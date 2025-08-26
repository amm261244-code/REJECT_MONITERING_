const BtnProps = (props: {
  onClick: () => void;
  children: React.ReactNode;
}) => {
  return (
    <button onClick={props.onClick} className="btn btn-primary btn-sm">
      {props.children}
    </button>
  );
};
export default BtnProps;
