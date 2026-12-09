from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

let sections = [
("Vocabulary from Pastisseria Puig’s project brief", [
("brand","marca (comercial)"),("call to action (CTA)","crida a l’acció"),("colour palette","paleta de colors"),
("functional requirements","requeriments funcionals"),("get in touch","posar-se en contacte"),
("information architecture (IA)","arquitectura de la informació"),("layout","disposició / maqueta"),
("mock-up","maqueta / model"),("ordering system","sistema de comandes"),("place an order","fer una comanda"),
("responsive","adaptable / responsiu"),("typography","tipografia"),("UI (user interface)","interfície d’usuari"),
("UX (user experience)","experiència d’usuari"),("wholesale customers","clients a l’engròs"),
("wireframe","wireframe / esquema de pàgina")]),
("Vocabulary from Reviewing the client brief", [
("approach","enfocament / plantejament"),("at once","alhora / de cop"),("core requirement","requisit fonamental"),
("deliver","lliurar / entregar"),("jump in","intervenir (en una conversa)"),("launch","llançament / posar en marxa"),
("meet the deadline","complir el termini"),("miss the deadline","no complir el termini"),
("MVP (minimum viable product)","producte mínim viable"),("populate","emplenar / introduir contingut"),
("release","versió / llançament"),("rush","fer de pressa / precipitar-se"),("smoothly","sense problemes / fluidament"),
("straightforward","senzill / directe"),("that’s the whole point","d’això es tracta / aquesta és la qüestió"),
("wireframe","wireframe / esquema de pàgina")]),
("Agreeing and disagreeing", [
("Exactly.","Exacte."),("Absolutely.","I tant. / És clar."),("I completely agree.","Hi estic totalment d’acord."),
("I agree to some extent.","Hi estic d’acord fins a cert punt."),("That’s fair.","Em sembla raonable. / És just."),
("Sounds good.","Sona bé / Em sembla bé."),("I’m not sure that’s the best approach.","No estic segur/a que sigui el millor enfocament."),
("That might work, but…","Això podria funcionar, però…"),
("I’m not completely sure it’s realistic.","No estic del tot segur/a que sigui realista."),
("I know what you mean, but…","Sé què vols dir, però…"),
("That’s a good point, however…","És un bon argument; tanmateix,…"),
("I hadn’t thought about it that way, but…","No ho havia vist d’aquesta manera, però…"),
("I see your point, but…","Entenc el que vols dir, però…"),
("I don’t completely agree.","No hi estic del tot d’acord."),
("I don’t think that will work because…","No crec que funcioni, perquè…")]),
("Vocabulary from Website proposal", [
("allow","permetre"),("approval","aprovació / vistiplau"),("browse","navegar / explorar"),
("catch up","posar-se al dia"),("convey","transmetre / expressar"),("hosting","allotjament web"),
("likely","probable / és probable que"),("maintenance","manteniment"),("outset","inici / des del principi"),
("SSL certificate (Secure Sockets Layer)","certificat SSL"),("wholesale","a l’engròs"),("within","en un termini de / dins de")]),
("Vocabulary from The “No thanks” button", [
("buried","enterrat / amagat"),("consent","consentiment"),("conversion trick","truc de conversió"),
("dark pattern","patró fosc / pràctica enganyosa"),("FOMO (fear of missing out)","por de perdre’s alguna cosa"),
("go live","publicar / posar en marxa"),("guilt message","missatge de culpa"),
("long-term damage","danys a llarg termini"),("miss out","perdre’s (quelcom)"),
("opt-in","acceptar / subscriure’s"),("opt-out","refusar / cancel·lar la subscripció"),
("pop-up","finestra emergent"),("short-term gains","guanys a curt termini"),
("sign off","donar el vistiplau / aprovar"),("sign-up flow","procés de registre"),("trust","confiança")]),
("Vocabulary from Dark patterns in UX design", [
("compelling","convincent / persuasiu"),("compliance","compliment / acceptació"),
("customer centricity","centralitat en el client"),("loyal customer","client fidel"),
("rack up","acumular"),("resort to","recórrer a / fer servir")]),
("Vocabulary from Designed to deceive", [
("add","afegir"),("authorities","autoritats"),("banners","bàners / pancartes digitals"),
("book a flight","reservar un vol"),("coined","encunyat / creat (un terme)"),
("conversion numbers","xifres de conversió"),("instead of","en lloc de"),("intervene","intervenir"),
("legal pressure","pressió legal"),("realise","adonar-se"),("rely on","dependre de / basar-se en"),
("suddenly","de sobte"),("tiny grey text","text petit i gris"),("travel insurance","assegurança de viatge"),
("warnings","avisos / advertències"),("widespread","generalitzat / molt estès")]),
("Vocabulary from A great team is built, not born", [
("back each other up","fer-se costat / recolzar-se"),("chip in","col·laborar / aportar el seu gra de sorra"),
("cover for (someone)","cobrir / fer la feina d’(algú)"),("give credit","reconèixer el mèrit"),
("handover","traspàs (de feina)"),("let (someone) down","fallar / decebre (algú)"),
("on the same page","amb la mateixa idea / d’acord"),("pull together","treballar plegats / remar a una"),
("step up","fer un pas endavant / assumir responsabilitat"),("strengths","punts forts"),("workload","càrrega de treball")]),
("Vocabulary from Readers respond", [
("come up with","tenir / acudir-se (una idea)"),("point out","assenyalar / fer notar"),
("sort out","resoldre / arreglar"),("take responsibility","assumir la responsabilitat")])
]

