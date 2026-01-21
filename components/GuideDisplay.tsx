import React from 'react';
import type { ScreeningGuide, QuestionSection } from '../services/aiTypes';

interface GuideDisplayProps {
    guide: ScreeningGuide;
}

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-4 h-4"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-4 h-4"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const QuestionCard: React.FC<{ question: QuestionSection; index: number }> = ({ question, index }) => (
    <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/50 hover:border-indigo-500/30 transition-all">
        <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-lg text-sm font-bold">
                {question.id || `Q${index + 1}`}
            </span>
            <h4 className="text-lg font-semibold text-slate-200">{question.title}</h4>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-4 mb-4 border-l-4 border-indigo-500">
            <p className="text-slate-300 italic">"{question.question}"</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
                <h5 className="text-sm font-medium text-emerald-400 mb-2 flex items-center gap-1">
                    <CheckIcon className="w-4 h-4" /> Listen For (Good)
                </h5>
                <ul className="space-y-1">
                    {question.listenFor.good.map((item, i) => (
                        <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                            <span className="text-emerald-500 mt-0.5">✓</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h5 className="text-sm font-medium text-rose-400 mb-2 flex items-center gap-1">
                    <XIcon className="w-4 h-4" /> Red Flags
                </h5>
                <ul className="space-y-1">
                    {question.listenFor.bad.map((item, i) => (
                        <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                            <span className="text-rose-500 mt-0.5">✗</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {question.followUps && question.followUps.length > 0 && (
            <div className="mb-4">
                <h5 className="text-sm font-medium text-amber-400 mb-2">Follow-up Questions</h5>
                <div className="flex flex-wrap gap-2">
                    {question.followUps.map((followUp, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-slate-300">
                            {followUp}
                        </span>
                    ))}
                </div>
            </div>
        )}

        {(question.strongExample || question.weakExample) && (
            <div className="grid md:grid-cols-2 gap-3 pt-4 border-t border-slate-700/50">
                {question.strongExample && (
                    <div className="bg-emerald-950/30 rounded-lg p-3 border border-emerald-800/30">
                        <span className="text-xs font-medium text-emerald-400 block mb-1">🟢 Strong Answer</span>
                        <p className="text-xs text-slate-400">{question.strongExample}</p>
                    </div>
                )}
                {question.weakExample && (
                    <div className="bg-rose-950/30 rounded-lg p-3 border border-rose-800/30">
                        <span className="text-xs font-medium text-rose-400 block mb-1">🔴 Weak Answer</span>
                        <p className="text-xs text-slate-400">{question.weakExample}</p>
                    </div>
                )}
            </div>
        )}
    </div>
);

export const GuideDisplay: React.FC<GuideDisplayProps> = ({ guide }) => {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-center">
                <h2 className="text-2xl font-bold text-white mb-1">{guide.title}</h2>
                <p className="text-indigo-200">{guide.jobTitle}</p>
                <div className="mt-3 flex items-center justify-center gap-4 text-sm text-indigo-100">
                    <span>⏱️ {guide.duration}</span>
                    <span>👤 Interviewer: ___________</span>
                    <span>📅 Date: ___________</span>
                </div>
            </div>

            {/* Objectives */}
            <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
                    🎯 Objectives
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {guide.objectives.map((objective, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                            <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-indigo-600" />
                            {objective}
                        </div>
                    ))}
                </div>
            </div>

            {/* Opening Script */}
            <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-slate-200 mb-3">📞 Opening Script</h3>
                <div className="bg-slate-900/50 rounded-lg p-4 border-l-4 border-purple-500">
                    <p className="text-slate-300 italic">"{guide.openingScript}"</p>
                </div>
                <p className="text-sm text-slate-500 mt-2">[WAIT FOR YES] → "Great! Let me start by learning about your current situation..."</p>
            </div>

            {/* Questions */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-200">📋 Screening Questions</h3>
                {guide.questions.map((question, i) => (
                    <QuestionCard key={question.id || i} question={question} index={i} />
                ))}
            </div>

            {/* Closing Script */}
            <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-slate-200 mb-4">🎬 Closing Script</h3>
                <p className="text-slate-400 mb-3 text-sm">"Thanks, [Name]. Based on our conversation..."</p>
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-emerald-950/30 rounded-lg p-4 border border-emerald-800/30">
                        <span className="text-sm font-medium text-emerald-400 block mb-2">🟢 QUALIFIED</span>
                        <p className="text-xs text-slate-400">{guide.closingScript.qualified}</p>
                    </div>
                    <div className="bg-amber-950/30 rounded-lg p-4 border border-amber-800/30">
                        <span className="text-sm font-medium text-amber-400 block mb-2">🟡 NEEDS INFO</span>
                        <p className="text-xs text-slate-400">{guide.closingScript.needsInfo}</p>
                    </div>
                    <div className="bg-rose-950/30 rounded-lg p-4 border border-rose-800/30">
                        <span className="text-sm font-medium text-rose-400 block mb-2">🔴 NOT FIT</span>
                        <p className="text-xs text-slate-400">{guide.closingScript.notFit}</p>
                    </div>
                </div>
            </div>

            {/* Checklist */}
            <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-slate-200 mb-3">✅ Post-Interview Checklist</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                    {guide.checklist.map((item, i) => (
                        <label key={i} className="flex items-center gap-3 text-sm text-slate-300 cursor-pointer hover:text-slate-200">
                            <input type="checkbox" className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-indigo-600" />
                            {item}
                        </label>
                    ))}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-700/50">
                    <h4 className="text-sm font-medium text-slate-400 mb-3">🎯 Recommendation</h4>
                    <div className="flex flex-wrap gap-2">
                        <label className="flex items-center gap-2 px-4 py-2 bg-emerald-900/30 rounded-lg text-sm text-emerald-400 cursor-pointer hover:bg-emerald-900/50 border border-emerald-800/30">
                            <input type="radio" name="recommendation" className="text-emerald-600" />
                            🟢 ADVANCE TO CLIENT
                        </label>
                        <label className="flex items-center gap-2 px-4 py-2 bg-amber-900/30 rounded-lg text-sm text-amber-400 cursor-pointer hover:bg-amber-900/50 border border-amber-800/30">
                            <input type="radio" name="recommendation" className="text-amber-600" />
                            🟡 REQUEST MORE INFO
                        </label>
                        <label className="flex items-center gap-2 px-4 py-2 bg-rose-900/30 rounded-lg text-sm text-rose-400 cursor-pointer hover:bg-rose-900/50 border border-rose-800/30">
                            <input type="radio" name="recommendation" className="text-rose-600" />
                            🔴 PASS
                        </label>
                        <label className="flex items-center gap-2 px-4 py-2 bg-blue-900/30 rounded-lg text-sm text-blue-400 cursor-pointer hover:bg-blue-900/50 border border-blue-800/30">
                            <input type="radio" name="recommendation" className="text-blue-600" />
                            🔵 SAVE FOR FUTURE
                        </label>
                    </div>
                </div>

                <div className="mt-4">
                    <h4 className="text-sm font-medium text-slate-400 mb-2">📝 Notes</h4>
                    <textarea
                        className="w-full h-24 bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-sm text-slate-300 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                        placeholder="Add your interview notes here..."
                    />
                </div>
            </div>
        </div>
    );
};

export default GuideDisplay;
