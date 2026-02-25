import { WindowControls } from '#components'
import { caseStudies } from '#constants';
import WindowWrapper from '#hoc/WindowWrapper';
import { ChevronLeft, ChevronRight, Copy, MoveRight, PanelLeft, Plus, Search, Share, ShieldHalf } from 'lucide-react';
import React from 'react'

const Safari = () => {
    return (
        <>
            <div id='window-header'>
                <WindowControls target="safari" />

                <PanelLeft className='ml-10 icon' />

                <div className='flex items-center gap-1 ml-5'>
                    <ChevronLeft className='icon' />
                    <ChevronRight className='icon' />
                </div>

                <div className='flex-1 flex-center gap-3'>
                    <ShieldHalf className='icon' />

                    <div className='search'>
                        <Search className='icon' />
                        <input
                            type="text"
                            placeholder='Engineering Case Studies & Design Architecture'
                            className='flex-1'
                        />
                    </div>
                </div>

                <div className='flex items-center gap-5'>
                    <Share className='icon' />
                    <Plus className='icon' />
                    <Copy className='icon' />
                </div>
            </div>

            <div className='blog'>
                <h2 className='text-3xl font-bold mb-10 border-b pb-4 border-gray-200'>Engineering Case Studies</h2>
                <div className='space-y-16 pb-12'>
                    {caseStudies.map(({ id, image, title, date, link, problem, solution, techStack }) => (
                        <div key={id} className='case-study grid grid-cols-1 lg:grid-cols-12 gap-8 bg-gray-50/50 p-6 rounded-xl border border-gray-100'>
                            <div className='lg:col-span-5 rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white flex items-center justify-center max-h-[300px]'>
                                <img src={image} alt={title} className="w-full h-full object-contain p-2" />
                            </div>

                            <div className='content lg:col-span-7 flex flex-col justify-center space-y-4'>
                                <p className='text-sm text-blue-600 font-semibold tracking-wide uppercase'>{date}</p>
                                <h3 className='text-2xl font-bold text-gray-900 leading-tight'>{title}</h3>

                                <div className='mt-2 space-y-3'>
                                    <div>
                                        <span className='font-semibold text-gray-800 block mb-1'>The Challenge:</span>
                                        <p className='text-gray-600 text-sm leading-relaxed'>{problem}</p>
                                    </div>
                                    <div>
                                        <span className='font-semibold text-gray-800 block mb-1'>The Solution:</span>
                                        <p className='text-gray-600 text-sm leading-relaxed'>{solution}</p>
                                    </div>
                                </div>

                                <div className='flex flex-wrap gap-2 pt-2'>
                                    {techStack.map((tech, idx) => (
                                        <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md border border-gray-200">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <a href={link} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-2 mt-4 text-blue-600 font-medium hover:text-blue-800 transition-colors w-max'>
                                    View Project
                                    <MoveRight className='w-4 h-4' />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

const SafariWindow = WindowWrapper(Safari, "safari");

export default SafariWindow;
