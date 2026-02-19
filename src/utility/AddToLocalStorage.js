import { toast } from "react-toastify";

const getStoredList = (type) => {
    const storedListStr = localStorage.getItem(type);
    const storedList = storedListStr ? JSON.parse(storedListStr) : [];
    return storedList;
}

const addToReadList = (id, type) => {
    const storedList = getStoredList(type);
    if(!storedList.includes(id)){
        storedList.push(id);
        localStorage.setItem(type, JSON.stringify(storedList));
        toast.success("Book added to list!");
    }else{
        toast.info("Book already in the list.");
    }
}

export { addToReadList, getStoredList };