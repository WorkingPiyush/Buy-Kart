import React, { useEffect, useState } from 'react'

interface Products {
    category: string;
}

interface FetchResponse {
    products: Products[];
}


function SideBar() {
    const [categories, setCategories] = useState<string[]>([]);
    const [keyWord] = useState<string[]>([
        "Apple",
        "Watch",
        "Fashion",
        "Trend",
        "Shoes",
        "Shirt",
    ]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch("https://dummyjson.com/products");
                const data: FetchResponse = await response.json();
                const uniqueCategories = Array.from(new Set(data.products.map(prod => prod.category)))
                setCategories(uniqueCategories);
            } catch (error) {
                if (error instanceof Error) {
                    console.error("Error While fetching categories", error.message);
                }
                console.error("Error While fetching", error);
            }
        }

        fetchCategories();
    }, [])



    return (
        <div className='w-64 p-5 h-screen'>
            <h1 className='text-2xl font-bold mb-8 mt-2'>BUYKART</h1>
            {/* Query Section */}
            <section>
                <input type="text"
                    className='border-2 rounded px-2 py-1.5 sm:mb-0'
                    placeholder='Search Products'
                />
                <div className='flex justify-center items-center'>
                    <input type="number" className='border-2 mr-3 px-5 py-3 w-full text-black text-center' defaultValue={1} placeholder='min' />
                    <input type="number" className='border-2 mr-3 px-5 py-3 w-full text-black text-center' defaultValue={1000} placeholder='max' />
                </div>

                {/* Categories Section */}
                <div className='mb-5'>
                    <h2 className='text-xl font-semibold mb-3'>Categories</h2>
                </div>

                {categories.map((cat, idx) => (
                    <label key={idx} className='block mb-2 cursor-pointer'>
                        <input type="radio" name="Category" value={cat} className='mr-2 w-4 h-4' />
                        {cat.toUpperCase()}
                    </label>
                ))}

                {/* Keyword Sections */}
                <div className='mb-5 mt-4'>
                    <h2 className='text-xl font-semibold mb-3'>Keywords</h2>
                </div>
                {keyWord.map((keyW, idx) => (
                    <button key={idx} className='block cursor-pointer mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200 transition-all'>
                        {keyW.toUpperCase()}
                    </button>
                ))}
                <button className='w-full mb-16 py-2 bg-black text-white mt-5'>
                    Reset Filters
                </button>

            </section>
        </div>
    )
}

export default SideBar