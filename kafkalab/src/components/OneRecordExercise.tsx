"use client";

import { useState } from "react";
import Link from "next/link";
import { useKafkaLabStoreAdapter, useKafkaStore } from "../store/kafka-store";
import { LabIcon } from "./LabIcon";
import "./guide-learning.css";

const firstSampleKey = "order-7F3K9";
const firstSampleValue = "order-created";

type OneRecordExerciseProps = {
  showPrediction?: boolean;
};

export function OneRecordExercise({ showPrediction = false }: OneRecordExerciseProps) {
  const { snapshot, actions } = useKafkaLabStoreAdapter();
  const [prediction, setPrediction] = useState<string | null>(null);
  const [sentExample, setSentExample] = useState(false);
  const worker = snapshot.consumers[0];
  const tutorialRecord = snapshot.partitions.flatMap((partition) => partition.messages)
    .find((message) => message.key === firstSampleKey && message.value === firstSampleValue);
  const tutorialReady = !!tutorialRecord
    && snapshot.messageCount === 1
    && snapshot.consumers.length === 1
    && worker?.autoCommit === false;
  const recordPartition = tutorialReady
    ? snapshot.partitions.find((partition) => partition.id === tutorialRecord.partition)
    : undefined;
  const read = tutorialReady ? recordPartition?.currentOffset ?? 0 : 0;
  const saved = tutorialReady ? recordPartition?.committedOffset ?? 0 : 0;

  function sendExample() {
    actions.reset();
    const consumer = useKafkaStore.getState().snapshot.consumers[0];
    if (consumer) actions.setConsumerAutoCommit?.(consumer.id, false);
    actions.produce({ key: firstSampleKey, value: firstSampleValue });
    setSentExample(true);
  }

  return <section className="kl-first-record" aria-labelledby="exercise-title">
    <div className="kl-first-record-heading">
      <span className="kl-overline">{showPrediction ? "BEGINNER / ONE ORDER" : "NEW TO KAFKA?"}</span>
      <h2 id="exercise-title">{showPrediction ? "Where did the order go?" : "Move your first order"}</h2>
      <p>Send example replaces the current workflow with one record and automatic saving off.</p>
    </div>
    {showPrediction ? <fieldset className="kl-first-record-prediction">
      <legend>Predict: where will this order be stored?</legend>
      <label><input type="radio" name="beginner-partition-prediction" value="partition-0" checked={prediction === "partition-0"} onChange={() => setPrediction("partition-0")} /> Partition 0</label>
      <label><input type="radio" name="beginner-partition-prediction" value="another-partition" checked={prediction === "another-partition"} onChange={() => setPrediction("another-partition")} /> Another partition</label>
      <p>Your prediction does not change the workflow. Send example is an explicit replacement action.</p>
    </fieldset> : null}
    <ol className="kl-first-record-steps">
      <li data-complete={tutorialReady}><span className="kl-first-record-number">1</span><strong>Send → store</strong><p>An order enters one partition.</p><button type="button" className="kl-button kl-button--red" onClick={sendExample}><LabIcon name="send" width="16" height="16" />{tutorialReady ? "Start fresh" : "Send example"}</button></li>
      <li data-complete={read > 0}><span className="kl-first-record-number">2</span><strong>Read → process</strong><p>Read next moves. Saved next stays.</p><button type="button" className="kl-button kl-button--white" onClick={() => actions.startReadingOneRecord?.()} disabled={!tutorialReady || read > 0}><LabIcon name={read > 0 ? "check" : "play"} width="16" height="16" />{read > 0 ? "Record read" : "Read record"}</button></li>
      <li data-complete={saved > 0}><span className="kl-first-record-number">3</span><strong>Save → resume safely</strong><p>Commit the next reading position.</p><button type="button" className="kl-button kl-button--white" onClick={() => worker && actions.commitConsumer(worker.id)} disabled={!tutorialReady || read === 0 || saved > 0}><LabIcon name="check" width="16" height="16" />{saved > 0 ? "Progress saved" : "Save progress"}</button></li>
    </ol>
    {tutorialReady && tutorialRecord ? <dl className="kl-first-record-evidence">
      <div><dt>Record ID</dt><dd>{tutorialRecord.id}</dd></div>
      <div><dt>Key</dt><dd>{tutorialRecord.key ?? "none"}</dd></div>
      <div><dt>Stored at (partition-local offset)</dt><dd>Partition {tutorialRecord.partition} · offset {tutorialRecord.offset}</dd></div>
      <div><dt>Assigned owner</dt><dd>{recordPartition?.assignedConsumerId ?? "unassigned"}</dd></div>
      <div><dt>Application outcome</dt><dd>{tutorialRecord.delivery?.applicationStatus ?? "not read"}</dd></div>
      <div><dt>Read next</dt><dd>{read}</dd></div>
      <div><dt>Committed next</dt><dd>{saved}</dd></div>
    </dl> : null}
    <div className="kl-first-record-status" role="status">{tutorialReady && tutorialRecord
      ? <><span>{saved > 0 ? "Done. The record remains stored after Save; only the group’s committed next offset advanced." : read > 0 ? "Read, but not saved yet. The stored record remains; read next and committed next are different." : `Stored in partition ${tutorialRecord.partition}, at partition-local offset ${tutorialRecord.offset}.`}</span>
        {showPrediction && sentExample && prediction ? <span>Your prediction {prediction === (tutorialRecord.partition === 0 ? "partition-0" : "another-partition") ? "matches" : "does not match"}: the order was stored in partition {tutorialRecord.partition}.</span> : null}
        <Link href="/">See it on the canvas <LabIcon name="arrow" width="14" height="14" /></Link></>
      : <span>Send the example to begin.</span>}</div>
  </section>;
}
