import "./AddToDos.css";
export const AddToDos = ({ text, handleChangheText, addToDo }) => {
  return (
    <>
      <section>
        <input  type="text" value={text} onChange={handleChangheText} />
        <button onClick={addToDo}>+</button>
      </section>
    </>
  );
};
