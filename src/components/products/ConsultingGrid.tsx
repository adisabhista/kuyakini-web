import { consultingServices } from '@/lib/data';
import Image from 'next/image';

const ConsultingGrid = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {consultingServices.map((service) => (
                <div key={service.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
                    <div className="relative h-48 bg-gray-200 overflow-hidden">
                        {/* Placeholder for actual image - using a colored div with curve for now if image fails or as a style */}
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>

                        {/* Decorative Curve */}
                        <div className="absolute bottom-0 right-0 w-24 h-24 bg-secondary rounded-tl-full opacity-20 group-hover:scale-110 transition-transform duration-500"></div>

                        {/* Placeholder Text/Icon if no image */}
                        <div className="absolute inset-0">
                            <Image
                                src={service.image_url}
                                alt={service.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    <div className="p-6">
                        <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                            {service.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ConsultingGrid;
