import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced';
const TEST_UNIT = '5';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: '1. In Japan, it is ________ polite to slurp when you eat noodles.', options: ['announced', 'been', 'considered'], correct: 2, explanation: '"Considered" fits because the sentence is describing how something is viewed in that culture. "Announced" is about making information public, so it does not match the idea of social opinion here.' },
        { id: 'g2', text: '2. ________, new research shows that people are twice as busy as they were ten years ago.', options: ['According to', 'Accordingly', 'Apparently'], correct: 2, explanation: '"Apparently" works because it introduces information that seems to be true based on evidence. "According to" would need an object after it, such as a person or report.' },
        { id: 'g3', text: '3. Your new flatmate ________ very nice.', options: ['seems that', 'seems', 'would appear that'], correct: 1, explanation: '"Seems" is correct because it fits directly before the adjective "very nice". "Seems that" needs a full clause after it, not just an adjective phrase.' },
        { id: 'g4', text: '4. Do you think we________ see Tomek at the event on Saturday?', options: ['may to', 'might', 'expect'], correct: 1, explanation: '"Might" is the natural modal for a possible future event in this sentence. "May to" is not grammatical because modal verbs are not followed by "to".' },
        { id: 'g5', text: '5. There are thought ________ more than 200 different types of fish in the river.', options: ['to be', 'being', 'there are'], correct: 0, explanation: 'The correct passive pattern is "are thought to be", so "to be" completes the structure properly. "Being" does not fit after "are thought" in this kind of reporting sentence.' },
        { id: 'g6', text: '6. ________ that eating garlic can boost your immune system.', options: ['It is claimed', 'Apparently', 'Reported'], correct: 0, explanation: '"It is claimed" is correct because it introduces a reporting structure followed by "that". "Apparently" can introduce a sentence too, but it would not match the exact formal reporting pattern used here.' },
        { id: 'g7', text: '7. Would you rather we ________ the date of the meeting?', options: ['were changed', 'change', 'changed'], correct: 2, explanation: 'After "would rather", we use a past form to talk about what we want someone else to do, so "changed" is right. "Change" sounds too direct and does not fit that structure.' },
        { id: 'g8', text: '8. The train is ________ to arrive at around 4.30 in the morning.', options: ['understood', 'expected', 'said that'], correct: 1, explanation: '"Expected" is the natural word because it gives a predicted arrival time. "Said that" cannot fit after "is" in this sentence structure.' },
        { id: 'g9', text: '9. The chief executive was understood ________ stolen thousands of pounds from the company before he resigned.', options: ['have to', 'have', 'to have'], correct: 2, explanation: 'The reporting pattern is "was understood to have + past participle", so "to have" is required. "Have" on its own leaves the structure incomplete.' },
        { id: 'g10', text: '10. I’d rather you ________ anyone what we have discussed today.', options: ['didn’t tell', 'don’t tell', 'tell'], correct: 0, explanation: 'After "I’d rather you", we use a past form, so "didn’t tell" is correct. "Don’t tell" is present tense and does not fit this pattern.' },
        { id: 'g11', text: '11. If only we ________ the map at home – we wouldn’t be lost!', options: ['hadn’t left', 'have left', 'leave'], correct: 0, explanation: '"Hadn’t left" is right because the sentence is regretting a past action with a present result. "Have left" is the wrong tense for this kind of unreal regret.' },
        { id: 'g12', text: '12. It’s getting late. I think ________ we went home.', options: ['it were time', 'it’s time', 'the time'], correct: 1, explanation: 'The natural expression is "it’s time we went home", so "it’s time" is the correct choice. "The time" does not create a complete sentence here.' },
        { id: 'g13', text: '13. According ________ newspaper, the economy isn’t going to improve any time soon.', options: ['to the', 'the', 'my'], correct: 0, explanation: 'The fixed phrase is "according to", so "to the" is needed before "newspaper". "According the" is not grammatical in English.' },
        { id: 'g14', text: '14. I’d rather you ________ your trainers at home. There’s not enough space in the suitcase for them.', options: ['leave', 'were leaving', 'left'], correct: 2, explanation: 'After "I’d rather you", we use a past form, so "left" is correct. "Leave" sounds tempting, but it does not fit the grammar of this structure.' },
        { id: 'g15', text: '15. Don’t you think it’s time you ________ the dishes? There’s quite a pile in the kitchen.', options: ['done', 'did', 'do'], correct: 1, explanation: 'The expression is "it’s time you did...", so "did" is correct here. "Do" is too direct and does not fit the idiomatic pattern.' },
        { id: 'g16', text: '16. I wish that I ________ enough money to go on holiday this year.', options: ['have', 'had', 'were having'], correct: 1, explanation: 'With "I wish" about a present situation, we use a past form, so "had" is right. "Have" sounds logical in meaning, but it is not the grammar used after "wish" here.' },
        { id: 'g17', text: '17. It ________ Tomasz has got a girlfriend.', options: ['would seem that', 'would that', 'appear'], correct: 0, explanation: '"Would seem that" is the correct reporting expression because it introduces a full clause naturally. "Appear" on its own would need to change form to fit the sentence.' },
        { id: 'g18', text: '18. The test is expected ________ difficult, but I’m sure you’ll pass it.', options: ['being', 'is', 'to be'], correct: 2, explanation: 'The pattern is "is expected to be", so "to be" is the only form that completes the structure. "Is" would create an ungrammatical repetition after "expected".' },
        { id: 'g19', text: '19. I wish I ________ how hard the job was before I accepted it.', options: ['have realized', 'realized', 'had realized'], correct: 2, explanation: '"Had realized" is right because the speaker is regretting something they did not know before another past event. "Realized" is past simple, but it does not show the earlier past clearly enough.' },
        { id: 'g20', text: '20. If ________ Sara were here. She’d know exactly what to do.', options: ['only', 'it were', 'rather'], correct: 0, explanation: 'The fixed expression is "If only...", used to express a strong wish or regret. "If rather" is not a real English structure, and "it were" does not fit the sentence meaning.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'v1', text: '21. tighten our belts', options: ['get a bank loan', 'pay back money', 'spend less money'], correct: 2, explanation: '"Tighten our belts" means reduce spending and live more carefully financially. It is about spending less, not about borrowing or repaying money directly.' },
        { id: 'v2', text: '22. quote', options: ['money received from the government', 'the first part of a larger payment', 'an estimate of how much a piece of work will cost'], correct: 2, explanation: 'A "quote" is an estimate given before work is done, usually to tell you the expected price. It is different from a deposit, which is money paid in advance.' },
        { id: 'v3', text: '23. time-consuming', options: ['takes a lot of time', 'doesn’t need much time', 'can be done at any time'], correct: 0, explanation: '"Time-consuming" describes something that takes a lot of time to do. It does not mean flexible timing, so "can be done at any time" is the wrong idea.' },
        { id: 'v4', text: '24. well-off', options: ['penniless', 'hard up', 'affluent'], correct: 2, explanation: '"Well-off" means having plenty of money, so it matches "affluent". "Penniless" means having no money at all, which is the opposite.' },
        { id: 'v5', text: '25. money you pay to travel by bus, plane, taxi, etc.', options: ['deposit', 'fine', 'fare'], correct: 2, explanation: 'The correct word is "fare", which is the price paid for a journey. A "fine" is a penalty, so it clearly does not fit this travel meaning.' },
        { id: 'v6', text: '26. before my time', options: ['I’m early', 'I wasn’t born yet', 'I’m not ready yet'], correct: 1, explanation: 'If something was "before my time", it happened before I was old enough to know about it, often before I was born. It is not about arriving early.' },
        { id: 'v7', text: '27. behind the times', options: ['punctual', 'old-fashioned', 'running late'], correct: 1, explanation: '"Behind the times" means old-fashioned and not modern in your ideas or style. It is about being outdated, not about timekeeping.' },
        { id: 'v8', text: '28. income', options: ['a gift of money', 'money that a bank lends', 'the amount of money that someone earns in a year'], correct: 2, explanation: '"Income" means the money a person receives regularly, especially from work. It is not the same as a loan from a bank.' },
        { id: 'v9', text: '29. balance', options: ['a legal document stating what should happen to someone’s money after they die', 'the amount of money available in a bank account', 'an amount of money that is paid at one specific time'], correct: 1, explanation: 'In banking, your "balance" is the amount of money currently in your account. A legal document about money after death would be a will, not a balance.' },
        { id: 'v10', text: '30. give someone a hard time', options: ['be late to meet someone', 'strongly criticize or treat someone unkindly', 'ask someone to help with something difficult'], correct: 1, explanation: 'To "give someone a hard time" means make things difficult for them, often by criticizing or bothering them. It is not about asking for help.' },
        { id: 'v11', text: '31. Laura’s never ________. We always end up waiting at least ten minutes for her.', options: ['time on', 'time out', 'on time'], correct: 2, explanation: '"On time" is the correct phrase because it means punctual. The other two are not natural expressions in this context.' },
        { id: 'v12', text: '32. My uncle spent ________ time checking the football results on his phone. It was so irritating!', options: ['the whole', 'much', 'all'], correct: 0, explanation: '"The whole time" is the natural expression for the entire period. "Much time" is possible in some sentences, but it does not fit this exact pattern as naturally.' },
        { id: 'v13', text: '33. My boss can be irritable _______ times but, on the whole, he’s good to work for.', options: ['on', 'at', 'of'], correct: 1, explanation: 'The fixed phrase is "at times", meaning sometimes. "On times" and "of times" are not correct English expressions.' },
        { id: 'v14', text: '34. I’ve got ten minutes to spare, but nothing to do. What can I do to ________ time?', options: ['make up', 'spend', 'kill'], correct: 2, explanation: 'To "kill time" means do something while waiting for time to pass. "Spend time" is possible in general, but the idiom needed here is "kill time".' },
        { id: 'v15', text: '35. He has ten minutes left to finish. If he’s not careful, he’s going to ________ of time.', options: ['take up', 'run out', 'kill'], correct: 1, explanation: 'The correct phrase is "run out of time", meaning have no time left. "Take up" is used for occupying time or space, not losing all your remaining time.' },
        { id: 'v16', text: '36. We had ________ time of our lives in New Zealand. It’s an incredible place!', options: ['a', 'the', 'a lot of'], correct: 1, explanation: 'The fixed expression is "the time of our lives", meaning an amazing experience. "A time of our lives" sounds wrong because the phrase is idiomatic.' },
        { id: 'v17', text: '37. Despite the traffic, we got to the airport with plenty of time to ________ before our flight departed.', options: ['take up', 'spare', 'save'], correct: 1, explanation: '"Time to spare" is the natural expression for having extra time available. "Save" does not fit because the time has already been gained, not stored for later.' },
        { id: 'v18', text: '38. It’s ________ time I bought myself a new pair of boots – these are starting to look scruffy!', options: ['about', 'behind', 'next'], correct: 0, explanation: '"It’s about time" is the fixed phrase used when something should have happened already. "Behind time" is about lateness, so it does not fit this structure.' },
        { id: 'v19', text: '39. You don’t need to finish this until next week, so ________ your time.', options: ['kill', 'spend', 'take'], correct: 2, explanation: 'The expression is "take your time", meaning there is no need to hurry. "Kill your time" would sound very unnatural here.' },
        { id: 'v20', text: '40. I can’t come out tonight. My coursework is taking up ________ at the moment.', options: ['a long time', 'any time', 'all my time'], correct: 2, explanation: '"Taking up all my time" means it is using nearly all the time available. "A long time" describes duration, but it does not fit naturally after "taking up" in this sentence.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: '41. Which word has a different sound?', options: ['focu<b>S</b>', 'di<b>S</b>tance', 'bu<b>S</b>yness'], correct: 2, explanation: '"Busyness" is the odd one out because the final sound is /z/. "Focus" and "distance" end with a /s/ sound.' },
        { id: 'p2', text: '42. Which word has a different sound?', options: ['m<b>O</b>re', 'neighb<b>OUR</b>', 'p<b>OOR</b>'], correct: 1, explanation: '"Neighbour" is different because the highlighted part ends with a schwa sound in British English. "More" and "poor" are closer to each other here.' },
        { id: 'p3', text: '43. Which word has a different sound?', options: ['recei<b>PT</b>', 'dou<b>BT</b>', 'bankru<b>PT</b>'], correct: 2, explanation: '"Bankrupt" is different because the final cluster is fully pronounced as /pt/. In "receipt" and "doubt", the highlighted letters do not produce the same full cluster.' },
        { id: 'p4', text: '44. Which word has a different sound?', options: ['water<b>SH</b>ed', 'wa<b>ST</b>e', 'rece<b>SS</b>ion'], correct: 1, explanation: '"Waste" is the odd one out because the highlighted letters sound like /st/. "Watershed" and "recession" both have a /ʃ/ sound.' },
        { id: 'p5', text: '45. Which word has a different sound?', options: ['mort<b>G</b>age', 'delu<b>G</b>e', 'psycholo<b>G</b>ist'], correct: 0, explanation: '"Mortgage" is different because the highlighted consonant has a hard /g/ sound. In "deluge" and "psychologist", the highlighted letter gives a /dʒ/ sound.' },
        { id: 'p6', text: '46. Which is the correctly stressed syllable?', options: ['a|<b>PPA</b>|rent|ly', '<b>A</b>|ppa|rent|ly', 'a|ppa|<b>RENT</b>|ly'], correct: 0, explanation: 'The stress falls on a-PPA-rent-ly, so option A is correct. The other answers move the stress too early or too late.' },
        { id: 'p7', text: '47. Which is the correctly stressed syllable?', options: ['re|ce|<b>SSION</b>', 're|<b>CE</b>|ssion', '<b>RE</b>|ce|ssion'], correct: 1, explanation: 'The word is stressed on re-CE-ssion, which makes option B correct. The other options place the stress on the wrong syllable.' },
        { id: 'p8', text: '48. Which is the correctly stressed syllable?', options: ['do|<b>NA</b>|tion', '<b>DO</b>|na|tion', 'do|na|<b>TION</b>'], correct: 0, explanation: 'The stress falls on do-NA-tion, so option A is right. The first and last syllables are not stressed.' },
        { id: 'p9', text: '49. Which is the correctly stressed syllable?', options: ['<b>MIND</b>|ful|ness', 'mind|<b>FUL</b>|ness', 'mind|ful|<b>NESS</b>'], correct: 0, explanation: 'The word is stressed at the beginning: MIND-ful-ness. The other options push the stress too far to the right.' },
        { id: 'p10', text: '50. Which is the correctly stressed syllable?', options: ['fi|nan|<b>CIAL</b>', 'fi|<b>NAN</b>|cial', '<b>FI</b>|nan|cial'], correct: 1, explanation: 'The stress falls on fi-NAN-cial, so option B is correct. The other answers put the stress on the first or last syllable instead.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({ ...student, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({ ...student, class: e.target.value })} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left text-lg leading-relaxed">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A', 'B', 'C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A', 'B', 'C'][i]}.</span>
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}