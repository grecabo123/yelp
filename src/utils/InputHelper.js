// input
export const handleInput = (Data, setData) => (e) => {
    e.persist();
    setData({...Data, [e.target.name] : e.target.value});
}