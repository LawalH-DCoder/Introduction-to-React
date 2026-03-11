interface CardProp {
  color: string;
  name: string;
}

const Card: React.FC<CardProp> = (prop) => {
  const { color, name } = prop;
  return (
    <div style={{ color }} className="card-style">
      {name}
    </div>
  );
};

export default Card;
