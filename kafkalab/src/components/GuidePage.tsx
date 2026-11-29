"use client";

import Link from "next/link";
import { kafkaQuizSources } from "../data/kafka-quiz/sources";
import { LabIcon } from "./LabIcon";
import { GuideExperiments } from "./GuideExperiments";
import { OneRecordExercise } from "./OneRecordExercise";

const learningSections = [
  { title: "Kafka concepts", items: [
    { question: "Why is ordering scoped to a partition?", answer: "Each partition has its own offsets. With an unchanged partition count and partitioner, the same key keeps selecting the same ordered lane. Different lanes can progress independently." },
    { question: "What does a consumer group own?", answer: "A group assigns each partition to one member at a time. Joining, leaving, or failing can move ownership in a rebalance. Extra members remain idle once every partition has an owner." },
    { question: "Read position, saved offset, and lag?", answer: "Read position is the next record to fetch. The saved offset is where the group resumes after restart. This lab's lag is the distance from that saved offset to the log end, so successful unsaved work can still count as lag." },
  ] },
  { title: "Interview Q&A", items: [
    { question: "How do you make replay safe?", answer: "Use a durable idempotency key or inbox entry in the same transaction as the side effect. Producer idempotence does not deduplicate consumer effects. Kafka transactions can couple Kafka outputs and offsets; an external database needs its own transaction boundary." },
    { question: "How do you diagnose a hot partition?", answer: "Compare lag and key frequency per partition, handler latency, and downstream limits. More workers cannot split an existing partition. A routing-key change may help parallelism while changing the ordering guarantee." },
  ] },
  { title: "Common traps", items: [
    { question: "Does a commit prove success?", answer: "No. A checkpoint can advance before the handler finishes. Save after the required side effect is durable, and make the crash-before-save replay window safe." },
    { question: "Can partition expansion change key routing?", answer: "Yes. A new partition count can send later records for a key to another lane. Plan the migration and validate the producer's partitioner when order matters." },
  ] },
  { title: "Real project situations", items: [
    { question: "A malformed record blocks the lane", answer: "Bound retries. Keep the original topic, partition, offset, key, and error when quarantining a record. Alert on that path and define replay after correction. Decide explicitly whether order or availability wins." },
    { question: "Backlog grows during a traffic spike", answer: "Separate publish pressure from slow handling. Check per-partition lag, processing latency, and rebalances. Remove the bottleneck or increase safe parallelism without overwhelming downstream services." },
  ] },
] as const;

export function GuidePage() {
  return <main id="main-content" className="kl-guide-page kl-learning-guide">
    <header className="kl-learning-guide-intro"><span className="kl-overline">GUIDE / LEARN BY DOING</span><h1>Make the failure make sense.</h1><p>Predict a change. Run it. Trace the record, the worker, and the saved position.</p></header>
    <GuideExperiments />
    <OneRecordExercise />
    <section className="kl-learning-reading" aria-labelledby="guide-reference-title"><h2 id="guide-reference-title">Keep these answers nearby</h2><div className="kl-learning-reading-sections">{learningSections.map((section) => <details className="kl-learning-reference" key={section.title}><summary>{section.title}</summary><div className="kl-learning-reading-items">{section.items.map((item) => <article key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></article>)}</div></details>)}</div>
      <p className="kl-learning-sources">Kafka reference: <a href={kafkaQuizSources.design} target="_blank" rel="noreferrer">design & semantics</a> · <a href={kafkaQuizSources.topics} target="_blank" rel="noreferrer">partitions</a> · <a href={kafkaQuizSources.consumerConfigs} target="_blank" rel="noreferrer">consumer configuration</a></p>
    </section>
    <div className="kl-learning-practice-link"><span>Test the reasoning with a new question.</span><Link href="/practice" className="kl-button kl-button--dark">Open Practice <LabIcon name="arrow" width="16" height="16" /></Link></div>
  </main>;
}
