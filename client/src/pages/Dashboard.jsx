import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [urls, setUrls] = useState([]);

    useEffect(() => {

        fetchUrls();

    }, []);

    const fetchUrls = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/url/myurls",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setUrls(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    const deleteUrl = async (id) => {

        try {

            await axios.delete(
                `http://localhost:5000/api/url/${id}`
            );

            fetchUrls();

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="min-h-screen bg-[#0f172a] text-white p-10">

            <div className="max-w-6xl mx-auto">

                <div className="flex items-center justify-between mb-10">

                    <div>

                        <h1 className="text-5xl font-bold">
                            Dashboard
                        </h1>

                        <p className="text-gray-400 mt-2">
                            Manage all your shortened URLs
                        </p>

                    </div>

                    <div className="bg-white/10 backdrop-blur-lg px-6 py-4 rounded-2xl border border-white/10">

                        <p className="text-gray-300">
                            Total URLs
                        </p>

                        <h2 className="text-3xl font-bold">
                            {urls.length}
                        </h2>

                    </div>

                </div>

                <div className="grid gap-6">

                    {
                        urls.map((url) => (

                            <div
                                key={url._id}
                                className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-6 hover:scale-[1.01] transition"
                            >

                                <div className="flex items-start justify-between">

                                    <div className="w-[80%]">

                                        <p className="text-gray-400 text-sm mb-2">
                                            Original URL
                                        </p>

                                        <a
                                            href={url.originalUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-lg break-all hover:text-green-400"
                                        >
                                            {url.originalUrl}
                                        </a>

                                        <p className="text-gray-400 text-sm mt-6 mb-2">
                                            Short URL
                                        </p>

                                        <a
                                            href={url.shortUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-green-400 text-lg hover:underline"
                                        >
                                            {url.shortUrl}
                                        </a>

                                    </div>

                                    <div className="text-right">

                                        <div className="bg-black/30 px-5 py-3 rounded-xl">

                                            <p className="text-gray-400 text-sm">
                                                Clicks
                                            </p>

                                            <h2 className="text-3xl font-bold mt-1">
                                                {url.clicks}
                                            </h2>

                                        </div>

                                        <button
                                            onClick={() => deleteUrl(url._id)}
                                            className="mt-5 bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl transition"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))
                    }

                </div>

            </div>

        </div>
    );
}

export default Dashboard;