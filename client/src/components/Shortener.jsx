import { useState } from "react";
import axios from "axios";

function Shortener() {

    const [url, setUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");

    const handleShorten = async () => {

        try {

            const token = localStorage.getItem("token");

            console.log("TOKEN:", token);

            const response = await axios.post(
                "http://localhost:5000/api/url/shorten",
                {
                    originalUrl: url
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            console.log(response.data);

            setShortUrl(response.data.shortUrl);

        } catch (error) {

            console.log(error);

            alert("Backend connection error");
        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-xl shadow-xl w-[500px]">

                <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
                    URL Shortener 🚀
                </h1>

                <input
                    type="text"
                    placeholder="Enter URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <button
                    onClick={handleShorten}
                    className="bg-blue-600 text-white w-full py-3 rounded-lg"
                >
                    Shorten URL
                </button>

                {
                    shortUrl && (

                        <div className="mt-6 text-center">

                            <p className="font-semibold">
                                Short URL:
                            </p>

                            <a
                                href={shortUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 underline"
                            >
                                {shortUrl}
                            </a>

                        </div>
                    )
                }

            </div>

        </div>
    );
}

export default Shortener;