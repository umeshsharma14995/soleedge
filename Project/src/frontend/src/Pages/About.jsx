import React from 'react';

export default function AboutPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <p className="text-base font-semibold leading-7 text-indigo-600">Established 2024</p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">About Watcher</h1>
                    <p className="mt-6 text-xl leading-8 text-gray-700">
                        We are a technology-first company dedicated to revolutionizing the way you shop for footwear and apparel. 
                        Our mission is to blend cutting-edge technology with high fashion to create an unparalleled online shopping experience.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        <div className="flex flex-col">
                            <dt className="text-base font-semibold leading-7 text-gray-900">
                                <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                                    </svg>
                                </div>
                                Immersive 3D & AR
                            </dt>
                            <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                <p className="flex-auto">We bring products to life. Our interactive 3D viewers and augmented reality try-on experiences give you the confidence to purchase online.</p>
                            </dd>
                        </div>
                        <div className="flex flex-col">
                            <dt className="text-base font-semibold leading-7 text-gray-900">
                                <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068M21 12a8.949 8.949 0 00-8.949-8.949A8.949 8.949 0 003.051 12a8.949 8.949 0 008.949 8.949A8.949 8.949 0 0021 12z" />
                                    </svg>
                                </div>
                                Product Authenticity
                            </dt>
                            <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                <p className="flex-auto">Every item on Watcher is 100% authentic, sourced directly from official brands and trusted sellers. We guarantee quality and stand by our products.</p>
                            </dd>
                        </div>
                        <div className="flex flex-col">
                            <dt className="text-base font-semibold leading-7 text-gray-900">
                                <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                                    </svg>
                                </div>
                                Data-Driven Insights
                            </dt>
                            <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                <p className="flex-auto">We leverage analytics to constantly improve our platform, curating a personalized and seamless shopping journey for every user.</p>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    );
}