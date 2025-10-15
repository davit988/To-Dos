import "./ToDos.css";
export const ToDos = ({ elm, changeIsDone, handleRemove }) => {
  return (
    <>
      <li key={elm.id}>
        <input
          type="checkbox"
          checked={elm.isDone}
          onChange={() => changeIsDone(elm.id)}
        />
        <p className={elm.isDone ? "done" : ""}>{elm.title}</p>
        <button className="removex" onClick={() => handleRemove(elm.id)}>
          X
        </button>
      </li>
    </>
  );
};
