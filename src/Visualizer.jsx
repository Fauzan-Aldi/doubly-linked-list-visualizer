import React, { useState, useEffect } from "react";
import { DoublyLinkedList } from "./linkedList/DoublyLinkedList";
import { motion } from "framer-motion";

const doublyLinkedList = new DoublyLinkedList();

[...Array(8)].forEach((val, i) =>
    doublyLinkedList.append(`Node-${i}`)
);

const Visualizer = () => {
    const [list] = useState(doublyLinkedList);
    const [current, setCurrent] = useState(list.head);
    const [animationSpeed, setAnimationSpeed] = useState(500); // ms
    const [isPlaying, setIsPlaying] = useState(false);
    const [input, setInput] = useState("");

    const [inputToIndex, setInputToIndex] = useState(0);

    const [, setVersion] = useState(0);

    const handleRemove = (node) => {
        list.remove(node);
        if (current === node) {
          setCurrent(node.next || node.prev || null); // Set current to next or prev node
        }

        setVersion((state) => state += 1);
      };

    const handleInput = () => {
        list.append(input);
        setVersion((state) => state += 1);
        setCurrent(list.head)
        setInput("");
    };
    
    const handleInputToIndex = () => {
        list.appendAtIndex(input, parseInt(inputToIndex, 10));
        setVersion((state) => state += 1);
        setCurrent(list.head)
        setInputToIndex(0);
        setInput("");
    };
    
    const handleInputAtHead = () => {
        list.appendAtHead(input);
        setVersion((state) => state += 1);
        setCurrent(list.head)
        setInput("");
    };

    const playTraversal = async () => {
        setIsPlaying(true);
        let node = current;
        while (node) {
            setCurrent(node);
            node = node.next;
            await new Promise((resolve) => setTimeout(resolve, animationSpeed));
        }
        setIsPlaying(false);
    };

    useEffect(() => {
        console.log(list)
    }, [list]);

    const len = list.toArray().length;

    return (
        <div className="flex flex-col items-center p-4">

            <div className="flex gap-4 mb-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter value"
                    className="border p-2 rounded"
                />
                <input
                    type="text"
                    value={inputToIndex}
                    onChange={(e) => setInputToIndex(e.target.value)}
                    placeholder="0"
                    className="border p-2 rounded w-10"
                />
                <button
                    onClick={handleInputAtHead}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Append Head
                </button>
                <button
                    onClick={handleInputToIndex}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Append Index
                </button>
                <button
                    onClick={handleInput}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Append
                </button>
            </div>

            <motion.div
                className="flex gap-4 mb-4 items-center flex-wrap px-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {list?.toArray()?.map((node, index) => (
                    <>
                        {/* {node.prev && <span className="-mt-2 mr-1 text-4xl">←</span>} */}
                        {/* <div className="p-2 border">
                            {node.prev ? "prev" : null}
                        </div> */}
                        <motion.div
                            key={index}
                            className={`p-4 border rounded ${node === current ? "bg-blue-500 text-white" : "bg-gray-200"
                                }`}
                        >
                            <div>{node.value}</div>

                        </motion.div>
                        {/* <div className="p-2 border">
                            {node.next ? "next" : null}
                        </div> */}
                        <div className="flex flex-col -space-y-9">
                            {((index == 0 && len > 1) || index < len - 1) && <span className="-mt-2 text-3xl">←</span>}
                            {node.next && <span className="-mt-2 ml-4 text-3xl">→</span>}
                        </div>
                    </>
                ))}
            </motion.div>

            <div className="flex gap-4 mb-4">
                <button
                    onClick={() => handleRemove(list.tail)}
                    disabled={isPlaying}
                    className={`px-4 py-2 rounded ${isPlaying
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-red-500 text-white"
                        }`}
                >
                    Remove
                </button>
                <button
                    onClick={() => setCurrent(current?.prev)}
                    disabled={!current?.prev || isPlaying}
                    className={`px-4 py-2 rounded ${!current?.prev || isPlaying
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-500 text-white"
                        }`}
                >
                    Previous
                </button>
                <button
                    onClick={() => setCurrent(current?.next)}
                    disabled={!current?.next || isPlaying}
                    className={`px-4 py-2 rounded ${!current?.next || isPlaying
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-500 text-white"
                        }`}
                >
                    Next
                </button>
                <button
                    onClick={playTraversal}
                    disabled={isPlaying}
                    className={`px-4 py-2 rounded ${isPlaying
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-green-500 text-white"
                        }`}
                >
                    Play
                </button>
            </div>

            <div className="flex items-center gap-4">
                <label htmlFor="speed" className="text-sm">
                    Animation Speed (ms):
                </label>
                <input
                    id="speed"
                    type="number"
                    value={animationSpeed}
                    onChange={(e) => setAnimationSpeed(parseInt(e.target.value, 10))}
                    className="border p-2 rounded w-20"
                />
            </div>
        </div>
    );
};

export default Visualizer;
