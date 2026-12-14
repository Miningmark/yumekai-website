import Image from "next/image";
import styled from "styled-components";

const colors = {
  background: "#363636",
  accent: "#ffb01e",
  text: "#e8e8e8",
  imageBackground: "#2b2b2b",
};

// Card: Bild links, Text rechts
const Card = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: ${colors.background};
  color: ${colors.text};
  border-radius: 8px;
  box-sizing: border-box;

  /* Sehr schmale Bildschirme: Bild über dem Text */
  @media (max-width: 360px) {
    flex-direction: column;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  flex: 0 0 110px;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 6px;
  background: ${colors.imageBackground};

  @media (max-width: 360px) {
    flex-basis: auto;
    width: 100%;
  }
`;

const Portrait = styled(Image)`
  object-fit: cover;
`;

const Content = styled.div`
  min-width: 0;
`;

const Name = styled.h3`
  margin: 0 0 0.25rem;
  font-size: 1.25rem;
  line-height: 1.2;
  color: ${colors.accent};
`;

const Role = styled.p`
  margin: 0 0 0.6rem;
  font-size: 0.9rem;
  color: ${colors.accent};
  opacity: 0.85;
`;

const Text = styled.div`
  font-size: 0.95rem;
  line-height: 1.45;

  p {
    margin: 0;
  }
`;

export default function MemberCard({ name, role, image, imageAlt, children }) {
  return (
    <Card>
      <ImageWrapper>
        <Portrait src={image} alt={imageAlt ?? `Portrait von ${name}`} fill sizes="110px" />
      </ImageWrapper>
      <Content>
        <Name>{name}</Name>
        {role && <Role>{role}</Role>}
        <Text>{children}</Text>
      </Content>
    </Card>
  );
}
