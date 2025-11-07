import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebaseConfig";
import { useState, useEffect } from "react";

// fetch data from the firestore database
const fetchTags = async () => {
  const collectionPath = "tags";
  const snapshot = await getDocs(collection(db, collectionPath)); // getDocs is used against axios plate form data

  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

//  save contributation Posting to the database
const personName = "Sally";
const tagIDs = ["1", "2", "3"];
const saveContribution = async (personName, tagIDs) => {
  await addDoc(collection(db, "contributions"), {
    personName,
    tagIDs,
    createdAt: serverTimestamp(),
  });
};

export default function FireStores() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const defaultObject = { personName: "sally", tagIDs: ["1", "2", "3"] };

  const [passObject, setPassObject] = useState(defaultObject);

  useEffect(() => {
    const getTags = async () => {
      try {
        const tagsFromDb = await fetchTags();
        setTags(tagsFromDb);
      } catch (error) {
        setLoading(false);
      }
    };
    getTags();
  }, []);

  console.log("Tags from state:", tags);

  if (loading) {
    return <div> loading... </div>;
  }
  return (
    <>
      <div> fireStore db fetching tags </div>
      <ul>
        {tags.map((tag) => (
          <li key={tag.id}>{tag.name}</li>
        ))}
      </ul>
    </>
  );
}
