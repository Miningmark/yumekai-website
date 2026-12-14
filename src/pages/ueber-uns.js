//Components
import MemberList from "@/components/elements/MemberList";
import MemberCard from "@/components/elements/MemberCard";
import SEO from "@/components/elements/SEO";

//Images
import markusImage from "/public/assets/images/personen/gruender-3.jpg";
import alexImage from "/public/assets/images/personen/gruender-1.jpg";

const members = [
  {
    name: "Markus Sibbe",
    role: "1. Vorsitzender",
    image: markusImage,
    text: (
      <p>
        Markus kümmert sich um die technische Infrastruktur des Vereins. Er sorgt dafür, dass
        Website und Online-Auftritte zuverlässig laufen, und unterstützt das Team bei allen Fragen.
      </p>
    ),
  },
  {
    name: "Alexander Hafner",
    role: "2. Vorsitzender",
    image: alexImage,
    text: (
      <p>
        Alexander bringt Erfahrung aus der Organisation privater Veranstaltungen mit. Im Verein ist
        er für die Finanzen zuständig und sorgt für eine saubere Buchführung sowie den Überblick
        über Einnahmen und Ausgaben.
      </p>
    ),
  },
];

export default function AboutUS() {
  return (
    <>
      <SEO
        title="Über uns"
        description="Die YumeKai e.V.: Wer hinter der YumeKai steht und wofür wir stehen."
        path="/ueber-uns"
      />
      <h1>YumeKai e.V.</h1>
      <p>
        Die YumeKai e.V. konzipiert, plant und führt die Veranstaltungsreihe YumeKai durch, die sich
        vor allem mit der (Populär-)Kultur Japans und Asiens beschäftigen. Gleichzeitig ist uns aber
        auch die westliche Populärkultur wichtig. <br />
        Unser Ziel ist es, auf unseren Veranstaltungen die Popkultur und klassische Kultur aus Japan
        und Asien für alle zugänglich zu machen. Wir möchten die Kunst und Kultur Asiens anschaulich
        und erlebbar für Jung und Alt präsentieren. Durch Informationsveranstaltungen,
        Diskussionsmöglichkeiten, Workshops und mehr möchten wir die Vielfalt dieser Kulturen nach
        Süddeutschland bringen. <br />
        Mit unseren Veranstaltungen möchten wir die japanische und asiatische Kultur fördern und
        Interessierten näherbringen. Besonderes Augenmerk legen wir dabei auf die japanische
        Popkultur wie Cosplay und Musik, sowie auf die japanische Zeichen- und Animationskunst. Wir
        wollen die Völkerverständigung durch die Vermittlung einer anderen Kultur fördern und somit
        Begegnungen zwischen Menschen unterschiedlicher Kulturen ermöglichen. <br />
        Der Gedanke hinter der YumeKai e.V. ist es, unseren Traum von mehr Conventions und
        Veranstaltungen rund um die japanische und asiatische Kultur zu verwirklichen. Wir glauben
        daran, dass solche Events die Möglichkeit bieten, Menschen zusammenzubringen, Wissen zu
        teilen, neue Erfahrungen zu machen und eine Brücke zwischen den Kulturen zu schlagen.
      </p>

      <h2>Unsere Vereinsmitglieder</h2>
      <MemberList>
        {members.map((member) => (
          <MemberCard key={member.name} name={member.name} role={member.role} image={member.image}>
            {member.text}
          </MemberCard>
        ))}
      </MemberList>
    </>
  );
}
