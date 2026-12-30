// « AI agents: an identity or a mandate? » — Stelau × Verifiables, ID Unlocked, Angers, 24–25 November 2026.
// The slides are in English. Each caption carries the idea in both languages. Remove an entry to withdraw a slide.
export interface Slide {n:number;title:string;fr:string;en:string}
export interface Chapter {fr:string;en:string;slides:Slide[]}
export const chapters:Chapter[]=[
 {fr:'La question',en:'The question',slides:[
  {n:1,title:'AI agents: an identity or a mandate?',fr:'Comment un agent peut agir pour une personne, et comment chacun peut le vérifier.',en:'How an agent can act for a person, and how anyone can check it.'},
  {n:2,title:'When an agent acts, who is acting?',fr:'Deux questions distinctes : quel est ce logiciel, et qui lui a permis d’agir ?',en:'Two separate questions: which software is this, and who allowed it to act?'},
  {n:3,title:'Agents now buy for the people they serve.',fr:'En magasin, en ligne, puis par délégation : la preuve utile porte désormais sur l’intention de la personne.',en:'In store, online, then by delegation: the proof that matters is now about the person’s intent.'},
  {n:4,title:'Consumers already use AI to decide what to buy.',fr:'Quelques ordres de grandeur sur l’usage de l’IA dans les achats, cités d’un séminaire GlobalPlatform et non vérifiés de façon indépendante.',en:'Some orders of magnitude on AI in shopping, quoted from a GlobalPlatform seminar and not independently verified.'},
  {n:5,title:'AI can already act, buy and pay.',fr:'Voix, vision, conversation : quatre exemples qui posent tous la même question.',en:'Voice, vision, conversation: four examples that all raise the same question.'},
  {n:6,title:'Two ways to look at an agent.',fr:'L’agent comme acteur, ou l’agent comme instrument. Chaque vision a son angle mort ; une clé relie les deux.',en:'The agent as a principal, or as an instrument. Each view has a blind spot; a key binds the two.'},
 ]},
 {fr:'Les quatre couches',en:'The four layers',slides:[
  {n:7,title:'Four questions every relying party asks.',fr:'Identité de l’agent, personne représentée, pouvoirs délégués et preuves : les quatre questions de celui qui reçoit la demande.',en:'Agent identity, the person behind it, delegated authority and evidence: what every recipient needs to know.'},
  {n:8,title:'The building blocks exist. Connecting them is recent work.',fr:'Les standards existent pour chaque couche. Leur assemblage est encore jeune.',en:'Standards exist for every layer. Putting them together is still new.'},
  {n:9,title:'Register the agent, sign every request.',fr:'Un agent enregistré signe ses requêtes. Le commerçant le reconnaît, sans savoir encore ce que voulait la personne.',en:'A registered agent signs its requests. The merchant recognises it, without yet knowing what the person wanted.'},
  {n:10,title:'The person proves who they are, and for whom.',fr:'Alice signe dans son wallet, avec ses pouvoirs. L’agent reçoit un mandat et ne voit jamais ses données.',en:'Alice signs in her wallet, with her powers. The agent receives a mandate and never sees her data.'},
  {n:11,title:'Tool access today: OAuth 2.1 with MCP.',fr:'Le jeton dit quelle API l’agent peut appeler. Il ne dit rien de l’achat.',en:'The token says which API the agent may call. It says nothing about the purchase.'},
  {n:12,title:'A mandate describes the purchase itself.',fr:'D’un côté, une capacité technique. De l’autre, un vol, des dates, un montant et une échéance.',en:'On one side, a technical capability. On the other, a flight, dates, an amount and an expiry.'},
 ]},
 {fr:'Le vol d’Alice',en:'Alice’s flight',slides:[
  {n:13,title:'Alice’s agent books her flight to Paris.',fr:'De la délégation à la preuve : le parcours complet en six étapes.',en:'From delegation to evidence: the whole journey in six steps.'},
  {n:14,title:'From one sentence to a signed mandate: Alice asks',fr:'Alice formule sa demande en une phrase. L’agent prépare le mandat.',en:'Alice makes her request in one sentence. The agent drafts the mandate.'},
  {n:15,title:'From one sentence to a signed mandate: she reviews the limits',fr:'Elle relit l’action, le trajet, le plafond, la validité et le seuil de confirmation.',en:'She reviews the action, route, ceiling, validity and confirmation threshold.'},
  {n:16,title:'From one sentence to a signed mandate: she approves',fr:'Elle approuve par biométrie, dans son wallet.',en:'She approves with biometrics, in her wallet.'},
  {n:17,title:'From one sentence to a signed mandate: the mandate is signed',fr:'Le mandat est signé et conservé dans le wallet.',en:'The mandate is signed and held in the wallet.'},
  {n:18,title:'From one sentence to a signed mandate: a notification arrives',fr:'L’agent a trouvé un vol à 872 € et prévient Alice.',en:'The agent has found a fare at €872 and lets Alice know.'},
  {n:19,title:'From one sentence to a signed mandate: she confirms the cart',fr:'Le prix dépasse son seuil de 600 € : elle confirme ce panier précis.',en:'The fare is above her €600 threshold: she confirms this exact cart.'},
  {n:20,title:'From one sentence to a signed mandate: the airline checks both',fr:'La compagnie a contrôlé l’agent et le mandat. Celui-ci a servi une fois, il est clos.',en:'The airline has checked the agent and the mandate, which is now used and closed.'},
 ]},
 {fr:'Preuves et règles',en:'Evidence and rules',slides:[
  {n:21,title:'What each party receives.',fr:'De la personne à sa banque, chacun reçoit ce qui lui est utile et garde la preuve de son étape.',en:'From the person to their bank, each party receives what it needs and keeps the proof of its own step.'},
  {n:22,title:'What Alice’s mandate contains.',fr:'Le mandat vu de l’intérieur : qui signe, quel agent, quelles limites. Exemple illustratif.',en:'Inside the mandate: who signs, which agent, what limits. Illustrative example.'},
  {n:23,title:'Each level of autonomy needs its own mandate.',fr:'Assisté, confirmé, encadré ou entre machines : plus l’agent décide, plus le mandat doit être précis.',en:'Assisted, confirmed, bounded or machine-driven: the more an agent decides, the more precise its mandate.'},
  {n:24,title:'From credentials to verifiable intent.',fr:'Après la confiance dans l’attestation et dans le paiement, la preuve de l’intention.',en:'After trust in the credential and in the payment comes proof of intent.'},
  {n:25,title:'SCA, the wallet and the agent.',fr:'Authentification forte, calendrier européen et wallet : ce qui est posé, et la responsabilité qui reste à trancher.',en:'Strong authentication, the European timeline and the wallet: what is settled, and the liability that is not.'},
  {n:26,title:'A ticket needs payment and identity attributes.',fr:'Proposition : le mandat liste les attributs nécessaires, et le wallet les remet directement à la compagnie.',en:'A proposal: the mandate lists the attributes required, and the wallet gives them directly to the airline.'},
  {n:27,title:'The verifier checks the agent and the mandate together.',fr:'Le cœur de la démonstration : cinq contrôles qui lient l’agent, le mandat et la demande.',en:'The heart of the argument: five checks that bind the agent, the mandate and the request.'},
  {n:28,title:'A wallet in the agent’s hands fixes neither audit nor risk.',fr:'Avec le mandat, chaque acte a un auteur et l’exposition a un plafond.',en:'With a mandate, every act has an author and the exposure has a ceiling.'},
 ]},
 {fr:'Et maintenant ?',en:'What next?',slides:[
  {n:29,title:'What can still go wrong.',fr:'Mauvais choix, délégations en chaîne, révocation, responsabilité, vie privée, fragmentation : les questions ouvertes.',en:'Poor choices, delegation chains, revocation, liability, privacy, fragmentation: the open questions.'},
  {n:30,title:'Running today, beyond the flight.',fr:'Ce que Verifiables fait déjà fonctionner, et d’autres usages du même mandat.',en:'What Verifiables already has running, and other uses for the same mandate.'},
  {n:31,title:'From confirmed purchases to autonomy.',fr:'Une progression indicative : la personne présente, l’autonomie encadrée, puis les chaînes d’agents.',en:'An indicative path: human present, bounded autonomy, then chains of agents.'},
  {n:32,title:'An agent needs an identity to be recognised, and a mandate to act.',fr:'La phrase à retenir, et quatre questions pour ouvrir la discussion.',en:'The line to remember, and four questions to open the discussion.'},
  {n:33,title:'Presented by Stelau and Verifiables.',fr:'Nicolas Chalanset, Stelau, et Alexis Delamare Deboutteville, Verifiables.',en:'Nicolas Chalanset, Stelau, and Alexis Delamare Deboutteville, Verifiables.'},
  {n:34,title:'References',fr:'Les spécifications et sources citées dans la présentation.',en:'The specifications and sources cited in the presentation.'},
 ]},
];
