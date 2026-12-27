import type { ProjectId } from '@/types/portfolio';

export interface CaseStudy {
  promise: string;
  context: string;
  focus: string;
  journey: string[];
  workflow: string[];
  decisions: { title: string; choice: string; tradeoff: string; evidence: string }[];
  limits: string;
  source: string;
  next: ProjectId;
}

export const caseStudies: Record<ProjectId, CaseStudy> = {
  prepstack: {
    promise: 'A study plan that fits the time you have.',
    context: 'Interview material is scattered across problem lists, notes and practice sessions. The harder part can be deciding what to study today, especially when the time available changes.',
    focus: 'Study planning, previewing changes and the boundary between AI-assisted analysis and application logic.',
    journey: ['Set a goal and available study time.', 'Follow a daily or weekly plan alongside learning material.', 'Review proposed plan changes, or explore supported role-analysis features.'],
    workflow: ['Goal and available time', 'Planning logic', 'Preview changes', 'Confirm plan'],
    decisions: [
      { title: 'Planning rules and AI have different jobs.', choice: 'Planning and completed-work handling are application concerns. The Role Analyzer uses AI to extract requirements and assess evidence, while the server computes the evidence-match score.', tradeoff: 'Code-derived arithmetic can be repeatable for the same assessed inputs; the AI extraction and assessment can still vary. The score is not a hiring probability.', evidence: 'Source review: planner and Role Analyzer (E02–E03).' },
      { title: 'Inspect a change before saving it.', choice: 'Plan changes have a preview step. The reviewed planner constructs a preview and accounts for completed items when rebuilding.', tradeoff: 'A preview supports user inspection. It does not by itself prove that stale saves, conflicts or every failed-save path are handled correctly.', evidence: 'Source-reviewed preview and completed-item handling (E02); deployed save-path reproduction pending.' },
      { title: 'Check the evidence cited by the model.', choice: 'The reviewed implementation checks quoted text and allowed plan references before assembling a role-analysis report.', tradeoff: 'Text provenance checks help establish where a quote came from. They cannot establish that every model interpretation is factually correct.', evidence: 'Role Analyzer source review (E03); model evaluation not reproduced.' },
    ],
    limits: 'The image is a genuine public landing capture, not an authenticated successful plan-generation recording. Detailed workflow captures are pending. Local load-test numbers are excluded here because their measured commits, environment and raw results have not been independently reproduced. No production capacity or uptime is claimed.',
    source: 'https://github.com/SahilSameer18/prepstack',
    next: 'inforge',
  },
  inforge: {
    promise: 'AI-assisted Gmail triage.',
    context: 'Email automation needs an understandable relationship between an intended action and what happens to a message. InForge explores that problem through AI-assisted Gmail workflows.',
    focus: 'Public product context and an evidence-conscious account of email automation.',
    journey: ['Explore the public product introduction.', 'Understand the email workflow and the intended action.', 'Inspect the available product controls before making inbox changes.'],
    workflow: ['User intention', 'Workflow controls', 'Gmail action', 'Review outcome'],
    decisions: [
      { title: 'Make the intended action understandable.', choice: 'This case introduces the user workflow before describing infrastructure. The available public evidence supports an AI-assisted Gmail product.', tradeoff: 'A concise product description cannot establish the exact approval, queue or recovery behavior. Those mechanisms need source and scenario evidence.', evidence: 'Public product context and résumé; detailed E04–E05 verification pending.' },
      { title: 'Keep recovery claims precise.', choice: 'The case avoids a universal undo or safety guarantee. A repository can expose the implementation for inspection, but a repository listing alone does not verify an operation.', tradeoff: 'The current case is deliberately shorter while detailed rule, retry and audit evidence remains incomplete.', evidence: 'Public repository discovered; detailed implementation review was not completed (E04–E05).' },
    ],
    limits: 'The authentic landing image establishes product context. It does not demonstrate successful OAuth, inbox actions or recovery. No private inbox was accessed for this portfolio. Historical response-time and test-count claims are excluded until their conditions and outputs are verified.',
    source: 'https://github.com/SahilSameer18/InForge',
    next: 'vaultdrive',
  },
  vaultdrive: {
    promise: 'File storage with organization and recovery.',
    context: 'A file product needs to explain more than choosing an upload. People need to know when a transfer is confirmed, where a file belongs and which recovery actions are available.',
    focus: 'Upload reservation, direct transfer, server-side confirmation and supported trash behavior.',
    journey: ['Choose a file and begin the supported upload flow.', 'Organize uploaded files into folders.', 'Use supported trash and restore actions to recover content.'],
    workflow: ['Reserve capacity', 'Direct transfer', 'Server confirmation', 'File available'],
    decisions: [
      { title: 'Separate file transfer from application requests.', choice: 'The reviewed upload flow reserves capacity and allows the browser to transfer bytes directly to the storage provider.', tradeoff: 'Keeping the payload off the application server makes confirmation a separate application boundary. A completed browser transfer alone is not the confirmed file record.', evidence: 'Upload controller source review, revision 38f6d8e (E06).' },
      { title: 'Confirm the stored asset on the server.', choice: 'The reviewed confirmation path checks provider-side asset information before updating the file record.', tradeoff: 'Reservation, failed transfer and confirmation are distinct states to account for. This source description is not an independently reproduced exactly-once or retry guarantee.', evidence: 'Signing and confirmation paths reviewed at revision 38f6d8e (E06).' },
      { title: 'Explain recovery within its real boundaries.', choice: 'Folder and trash behavior is described through the reviewed restore and deletion implementation, rather than a promise that every deletion can be reversed.', tradeoff: 'Separately trashed items and permanent deletion need specific scenarios. The case does not imply unlimited retention or universal recovery.', evidence: 'Trash controller and utility source review, revision 38f6d8e (E07).' },
    ],
    limits: 'The image is the actual public landing page, including its labeled illustrative workspace. It is not a successful authenticated upload capture. File-size configuration and recorded test counts are excluded pending current configuration and output verification. No transfer speed, universal rollback or unlimited recovery is claimed.',
    source: 'https://github.com/SahilSameer18/vaultDrive/tree/38f6d8e5795f48d0f4dde40f5f58c73d6342c221',
    next: 'prepstack',
  },
};
