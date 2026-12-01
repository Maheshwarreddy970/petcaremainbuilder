import React from 'react';
import { cn } from '@/lib/utils';
import SmartHeading from '../ui/SmartHeading';

interface PersonBlockProps {
    person: any;
    isSecondary?: boolean;
}

function PersonBlock({ person, isSecondary = false }: PersonBlockProps) {
    if (!person) return null;

    const headingText = person.heading?.text !== undefined ? person.heading.text : person.heading;
    const subheadingText = person.subheading?.text !== undefined ? person.subheading.text : person.subheading;
    const descText = person.description?.text !== undefined ? person.description.text : person.description;

    const signatureText =
        person.signature?.text !== undefined
            ? person.signature.text
            : typeof person.signature === 'string'
              ? person.signature
              : null;
    const signatureSrc = person.signature?.src;

    const images = person.images || [];

    return (
        <div
            className={cn(
                'grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center',
                isSecondary && 'mt-16 pt-16 md:mt-24 md:pt-24 border-t border-neutral-200/70'
            )}
        >
            {/* Left Column: Text & Bio */}
            <div className="flex flex-col items-start text-left order-2 lg:order-1">
                {subheadingText && (
                    <h3
                        className={cn(
                            'hidden md:block text-sm md:text-base font-bold uppercase tracking-widest mb-4',
                            person.subheading?.className
                        )}
                        style={{ color: person.subheading?.color || '#994500' }}
                    >
                        {subheadingText}
                    </h3>
                )}

                <SmartHeading
                    as="h2"
                    text={headingText}
                    className={cn(
                        'hidden md:block font-medium text-4xl md:text-[48px] leading-[1.2] tracking-[-1.5px] mb-6',
                        person.heading?.className
                    )}
                    style={{ color: person.heading?.color || person.headingColor || '#1e0c05' }}
                />

                <div
                    className={cn('text-base md:text-lg leading-[1.8] space-y-6', person.description?.className)}
                    style={{ color: person.description?.color || '#625b5b' }}
                >
                    {typeof descText === 'string' &&
                        descText.split('\n').map(
                            (paragraph: string, i: number) => paragraph.trim() && <p key={i}>{paragraph}</p>
                        )}
                </div>

                {(signatureSrc || signatureText) && (
                    <div className={cn('mt-10', person.signature?.className)}>
                        {signatureSrc ? (
                            <img
                                src={signatureSrc}
                                alt={person.signature?.alt || `${headingText} Signature`}
                                className="h-16 md:h-20 w-auto object-contain drop-shadow-sm opacity-90"
                            />
                        ) : (
                            <div
                                className="font-['Playfair_Display'] italic text-3xl"
                                style={{ color: person.signature?.color || '#1e0c05' }}
                            >
                                {signatureText}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Right Column: Adaptive Image Grid (1, 2, or 4 Photos) */}
            <div className={cn('relative w-full order-1 lg:order-2', person.imageGrid?.className)}>
                <div>
                    {subheadingText && (
                        <h3
                            className={cn(
                                'block md:hidden text-center text-sm font-bold uppercase tracking-widest mb-4',
                                person.subheading?.className
                            )}
                            style={{ color: person.subheading?.color || '#994500' }}
                        >
                            {subheadingText}
                        </h3>
                    )}

                    <SmartHeading
                        as="h2"
                        text={headingText}
                        className={cn(
                            'block md:hidden text-center font-medium text-4xl md:text-[48px] leading-[1.2] tracking-[-1.5px] mb-6',
                            person.heading?.className
                        )}
                        style={{ color: person.heading?.color || person.headingColor || '#1e0c05' }}
                    />
                </div>

                {images.length === 1 && (
                    <div className="group rounded-[30px] overflow-hidden shadow-lg aspect-[4/5] max-w-md mx-auto border border-gray-100/50">
                        <img
                            src={images[0].src}
                            alt={images[0].alt || headingText || 'Team Member'}
                            className={cn(
                                'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                                images[0].className
                            )}
                        />
                    </div>
                )}

                {images.length === 2 && (
                    <div className="grid grid-cols-2 gap-4 md:gap-6 items-center">
                        <div className="group rounded-[30px] overflow-hidden shadow-lg aspect-[4/5] border border-gray-100/50">
                            <img
                                src={images[0].src}
                                alt={images[0].alt || headingText || 'Team Member'}
                                className={cn(
                                    'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                                    images[0].className
                                )}
                            />
                        </div>
                        <div className="pt-8 md:pt-12">
                            <div className="group rounded-[30px] overflow-hidden shadow-lg aspect-[4/5] border border-gray-100/50">
                                <img
                                    src={images[1].src}
                                    alt={images[1].alt || headingText || 'Team Member'}
                                    className={cn(
                                        'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                                        images[1].className
                                    )}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {images.length >= 3 && (
                    <div className="grid grid-cols-2 gap-4 md:gap-6 items-center">
                        <div className="space-y-4 md:space-y-6">
                            {images[0] && (
                                <div className="group rounded-[30px] overflow-hidden shadow-lg aspect-square border border-gray-100/50">
                                    <img
                                        src={images[0].src}
                                        alt={images[0].alt || 'Founder'}
                                        className={cn(
                                            'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                                            images[0].className
                                        )}
                                    />
                                </div>
                            )}
                            {images[1] && (
                                <div className="group rounded-[30px] overflow-hidden shadow-lg aspect-[4/5] border border-gray-100/50">
                                    <img
                                        src={images[1].src}
                                        alt={images[1].alt || 'Pet'}
                                        className={cn(
                                            'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                                            images[1].className
                                        )}
                                    />
                                </div>
                            )}
                        </div>

                        <div className="space-y-4 md:space-y-6 pt-12 md:pt-20">
                            {images[2] && (
                                <div className="group rounded-[30px] overflow-hidden shadow-lg aspect-[4/5] border border-gray-100/50">
                                    <img
                                        src={images[2].src}
                                        alt={images[2].alt || 'Pet'}
                                        className={cn(
                                            'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                                            images[2].className
                                        )}
                                    />
                                </div>
                            )}
                            {images[3] && (
                                <div className="group rounded-[30px] overflow-hidden shadow-lg aspect-square border border-gray-100/50">
                                    <img
                                        src={images[3].src}
                                        alt={images[3].alt || 'Clinic'}
                                        className={cn(
                                            'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                                            images[3].className
                                        )}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function FounderSection({ data }: { data: any }) {
    if (!data) return null;

    const members = Array.isArray(data.members) ? data.members : [];

    return (
        <section
            id="founder"
            className={cn('py-20 md:py-32 w-full overflow-hidden', data.section?.className)}
            style={{ backgroundColor: data.section?.bg || '#ffffff' }}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <PersonBlock person={data} />
                {members.map((member: any, index: number) => (
                    <PersonBlock key={index} person={member} isSecondary />
                ))}
            </div>
        </section>
    );
}