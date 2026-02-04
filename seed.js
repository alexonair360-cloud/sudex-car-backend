import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from './models/Car.js';

dotenv.config();

const cars = [
    {
        brand: 'Tata',
        model: 'Nexon',
        variant: 'XM',
        year: 2021,
        price: 845000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kilometers: 42000,
        owner: '1st Owner',
        bodyType: 'SUV',
        color: 'Silver',
        registrationNumber: 'MH01AB1234',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBMQsVm6gj-VBTMPPoR2ja0eS7kpksNDIDdkvju1ZXninwXwI-9E5ng3yC0ZK0yFpgBFKG22oaOc-TcLKkSMYa1FXwnDgcVl6ZMhwU26eryMH6ux_DCrDZmx4LgvF-D0E9mEeW-PmbIrux7IK6LZXyT0MSQ3cnvCeFjYiFNgxo70CVkaQC1mIOm_kF22zDPH4M9xVQBaW_Xha4HKltwLn5626Vkivydy9U73dodwn3WA5VsSccD92EyQc8G718I7xh04x2Ya_1gfOSJ'],
        status: 'available',
        isNew: true,
        isCertified: true,
        specifications: {
            engine: '1199 cc',
            mileage: '17.0 kmpl',
            insurance: 'Comprehensive (Dec 2024)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Mar 2021'
        },
        location: { city: 'Mumbai', area: 'Andheri West' }
    },
    {
        brand: 'Hyundai',
        model: 'Creta',
        variant: 'SX',
        year: 2022,
        price: 1490000,
        fuelType: 'Diesel',
        transmission: 'Automatic',
        kilometers: 15500,
        owner: '1st Owner',
        bodyType: 'SUV',
        color: 'Blue',
        registrationNumber: 'MH02CD5678',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAU6WHIIz9ZcAC3SceiGJuE4F9UZO1ejaGvMW4zCxSOGJ4QWg2mZiSiGgqxu5cdd6bHNAR5vbbTfhLuT5m-Ci1ta1DHXqxmw7uYSlmO-5DYAG2BtVCKyFE1eR34ZPgwhNaAAOATcv-BosPO7gkmjoYQ_EAbP1xOJr_VOxEBL07KKGpe5Opkbm69sbppwyyRi98M34QAlMvPSsEF2KAtidUGlzS4ApkdcP49Xrr1yvEKUbkBMSBZgip6nA3bMoqhe_k7BpI_SaCbLOYe'],
        status: 'available',
        isCertified: true,
        isVerified: true,
        specifications: {
            engine: '1493 cc',
            mileage: '21.0 kmpl',
            insurance: 'Comprehensive (Aug 2025)',
            rtoLocation: 'MH-02 (Mumbai)',
            manufacturingDate: 'Oct 2022'
        },
        location: { city: 'Mumbai', area: 'Bandra' }
    },
    {
        brand: 'Honda',
        model: 'City',
        variant: 'V',
        year: 2019,
        price: 720000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kilometers: 58000,
        owner: '2nd Owner',
        bodyType: 'Sedan',
        color: 'White',
        registrationNumber: 'MH01EF9012',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCrdkrKc6p-KfE1QUGIIK2hjVkb27AcQGUQ_jAWAVdyVf647qhCaqFf14jb-HHhMG6ADKavMqj_W26GBuo-_QNzMmHOcq0wzD8_W-a53WPZ1kVlSJWKbGNewsBRqpaDyLIEZABUZ9NUGrnHbAMBh5tSu94Td5wIAjSOVnzbgeucf_UGP33KlTiBEsIRhUYZB6FglbR1dIECLnsg5oTpopTu5t74E8akztlX_W-0_Dp-mEsYtnw-unUM7RTi23K016_fmevqiI8bL8TC'],
        status: 'available',
        isCertified: true,
        specifications: {
            engine: '1497 cc',
            mileage: '17.4 kmpl',
            insurance: 'Third Party (Jun 2025)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Sep 2019'
        },
        location: { city: 'Mumbai', area: 'Powai' }
    },
    {
        brand: 'Mahindra',
        model: 'XUV700',
        variant: 'AX7',
        year: 2023,
        price: 2250000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        kilometers: 8200,
        owner: '1st Owner',
        bodyType: 'SUV',
        color: 'Dark Grey',
        registrationNumber: 'MH01GH3456',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCEzHSnxBpVrBDDihAE1I4mL9k18G29S5cldBtXLrGEdjYcWAx6gVksSpEugfM23ityBdnCKEXXbQO9y_nRql7A_qOqmR_FQlLRXjnQtPDad3oWKGA5vNmr0byKKERd_lA4eCSwFQfC9MLOgt0-XOdAdEw6LVCqzY5Oo_WTJPlOcNdMpErTYJ0_h7f8n88rqB5hE3E-uihwryAyHL_0lMQqM48eDfPRUUo7BC8NzIH_oBGjG4BXo2NalV_fty5HQY1nkw53CXpLGRs1'],
        status: 'available',
        isHot: true,
        isCertified: true,
        specifications: {
            engine: '1997 cc',
            mileage: '13.0 kmpl',
            insurance: 'Comprehensive (Dec 2025)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Jan 2023'
        },
        location: { city: 'Mumbai', area: 'Goregaon' }
    },
    {
        brand: 'Maruti Suzuki',
        model: 'Swift',
        variant: 'VXI',
        year: 2021,
        price: 575000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kilometers: 35000,
        owner: '1st Owner',
        bodyType: 'Hatchback',
        color: 'Red',
        registrationNumber: 'MH04IJ7890',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAAW8pc6xKEtiLD9g53XfagOE85T_DSViokeM0PzqMecXXA42tdmG2oMrovM-v5EQAy18b_jFxVSPOba72794GsZL7ALdCYEJPx5R6e-cSw7_5g60bBfDFNQzY6R4DieunyoBv_WBx8gjHw5Cg9dxd5BH_k5GS5is7gFhY8oMFkRhjiKo1SEhGArSI5vgTeOFHnShZO9dg8aW5pWRf0WiTHt4YEGB-CnpvIjBSbjS_aRIu-j0xQYwIY6Vz_N5oZOd4jc5WlSVGoBQ4M'],
        status: 'available',
        isVerified: true,
        specifications: {
            engine: '1197 cc',
            mileage: '22.0 kmpl',
            insurance: 'Comprehensive (Mar 2025)',
            rtoLocation: 'MH-04 (Thane)',
            manufacturingDate: 'Jul 2021'
        },
        location: { city: 'Mumbai', area: 'Thane' }
    },
    {
        brand: 'Hyundai',
        model: 'i20',
        variant: 'Asta',
        year: 2022,
        price: 840000,
        fuelType: 'Diesel',
        transmission: 'Manual',
        kilometers: 18200,
        owner: '1st Owner',
        bodyType: 'Hatchback',
        color: 'White',
        registrationNumber: 'MH01KL2345',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCiX61yLy4avmcvCNsZRwfKa288fS6_bZnOGQW6Y9pakmAywaywNddZE7XG0jYZL7PS-nnRSbpqEK5EOEJdtZKg3gWvSreRCgDmKLRFfbUa7_teOv4cmqC02hOVM9bL_xOo-HDyNcIJ7yv3dfHwwQ5H4ahTMZKr__q65tXiYS6KhC6tM7jE-EPp8S1cP1MLZIXjGujLJRlTiysd_s0xBwgTRUAIWxOy9co-avTolT0d8D3AgADtU0zdZ6487ITMoQchQ_MHtXycZbj4'],
        status: 'available',
        isHot: true,
        isCertified: true,
        specifications: {
            engine: '1493 cc',
            mileage: '25.0 kmpl',
            insurance: 'Comprehensive (Nov 2024)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Feb 2022'
        },
        location: { city: 'Mumbai', area: 'Colaba' }
    },
    {
        brand: 'Tata',
        model: 'Nexon',
        variant: 'XZ+',
        year: 2020,
        price: 915000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kilometers: 42000,
        owner: '2nd Owner',
        bodyType: 'SUV',
        color: 'Silver',
        registrationNumber: 'MH02MN6789',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuB_6G8eUd6Ak9HIT6-oFxjiwL3tFAAUDU1YuZjnpy_DS_JBy6kahmAsKOVhPnRCyhH_4FuReG-GPfPKg3wcXBQ3kDG24RVhzMFTA36VJnNXfdmaEHLE0hD288hCPAIY8YYyR_cDYrObxy-WB4ux7Pw-hulSg4pfej1CJ7iBBvAGLnCTxgMp62pn--OiReiflKrIxTdZouZHGJT-zkvA-2Pf-cZqSVs0a0yH7da5QMjv87yVOgZBJyHL1h-ij42eGawfeOopt_Zh_8uE'],
        status: 'available',
        specifications: {
            engine: '1199 cc',
            mileage: '17.0 kmpl',
            insurance: 'Comprehensive (Sep 2024)',
            rtoLocation: 'MH-02 (Mumbai)',
            manufacturingDate: 'May 2020'
        },
        location: { city: 'Mumbai', area: 'Worli' }
    },
    {
        brand: 'Honda',
        model: 'City',
        variant: 'VMT',
        year: 2019,
        price: 785000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kilometers: 55000,
        owner: '1st Owner',
        bodyType: 'Sedan',
        color: 'Blue',
        registrationNumber: 'MH01OP1234',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCvH1gYbLcgyPcus7KjKJ3k3KC40j5IAN40bZU72jUKmgjIrM54mrtxvFOIV2O7n6nrNCS8TPsabscUcWqtjw00uLq88h1tFc0kcEX3EAlIVL39_vsADtj3DUvjti_5RjhRooKXlhl3hN3M5dK7aWU1jmcya17n9oSeSLgd9Z06Zc_zKxZ5BwQ2W45PE1sgyxNyXLzZYXK1B_WRMzwS8wDviL3a2TrtKUEsjCdRrk3iieqlnDWO5wqslcPo2cAEr1vyo_weVVJFWp7g'],
        status: 'available',
        isCertified: true,
        specifications: {
            engine: '1497 cc',
            mileage: '17.5 kmpl',
            insurance: 'Comprehensive (Aug 2024)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Jun 2019'
        },
        location: { city: 'Mumbai', area: 'Dadar' }
    },
    {
        brand: 'Hyundai',
        model: 'Creta',
        variant: 'SX (O)',
        year: 2021,
        price: 1845000,
        originalPrice: 1920000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        kilometers: 12400,
        owner: '1st Owner',
        bodyType: 'SUV',
        color: 'Polar White',
        registrationNumber: 'MH01QR5678',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuA_SAAxd7spKYXbJ_oComZ6jEegtIDIcYskzsTFXfJBjlFXt-1k7H6r6Itnt6qedHIF4O5PICkT5zloa2fxdtisfYGGJl8yer92sksY5IOidSP0mvOiQ6Oe5srru15Zp5FD8LkyibvfrsWordde42FJbyiO0Z-K11OJyJ_yQXRuybVeNgHllmQlvcueD5aFl6ch5UqCf6s09MXNe46yotBABXR-esTaIOiyvsX1xkquZHtNRZ1v9HPE9EP9qNVRwcbLsUDm3V9DJU_k',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD084VDMI7nJnwicbdzEi61Qd-N1aLQrJZrkqWGAuNPcewbuvR8t2AgxxnNjjjsOsVKuKGaJx71tx8WFojiUT3RH63OFbZmJ9n45O0FHjighUWCEU7864Yi_xXCJt6OCHnGoZm5_A6aap71jqS8klPCGqHD4H0IesdUwNLeyx5qonjmkeWE16YjZ2SflH7CC4GLjK1b2p3hK0a9KRQqPAJwMr-n8vN5WakP65W03hbKlmet34AXARi8g0nMnNvKKzCaCJboG3q__eI9',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuC7tIxmesC1Vj2EQXX3y69x_yUEP5bpBEGLPnnSBA7i444nugAL-6FpjqZkv8jBZJ4VbsVyL7zijgW8T6UZfEPUEsaPVa3eNmFxRwBd-xCEh_c2xuJNgQAsJdBRMobzMR5ZzixZTqja6lWHY2SEMgxKixlCuQP8FzKGlAdLc0jAMni2830guZvlEzga2ebqrCFzDyg8J2e1BXaQnC43GGcphxz6w6Jp1iu9FMX5As_LhcAfHWwdVU1YUtgE05S_qrpXp3WnRBgOk490'
        ],
        status: 'available',
        isCertified: true,
        isNew: true,
        specifications: {
            engine: '1497 cc',
            mileage: '17.0 kmpl',
            insurance: 'Comprehensive (Aug 2024)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Oct 2021'
        },
        location: { city: 'Mumbai', area: 'Andheri West' }
    },
    {
        brand: 'Maruti Suzuki',
        model: 'Swift',
        variant: 'VXI',
        year: 2021,
        price: 645000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kilometers: 12400,
        owner: '1st Owner',
        bodyType: 'Hatchback',
        color: 'White',
        registrationNumber: 'MH01ST9012',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDIGbaf8HqOGxh03oabdNMTWvN3fcVXmo7eOLu2rqFuUi4xdGdWy6uHbRyo_toRAxCF-Q68gYZpjdTBQBAe0ha3p9Sg0EOd9ko3Nx0csZWL9-zUQ0VEK5OJNfCXSI7l1ISWpI3C2DqDuTycuiTcCzN7Zw50xmeqmy7bsgMjf7kwhYmX1034ph3OTRUuT6BMS_LwtEETv_pk4OzDo1f-Kdjt783UaOhEC-iep8wmna191rEMKuuwRb4OfL82ZBwd3gJYLYX9A9AbL9fi'],
        status: 'available',
        isVerified: true,
        specifications: {
            engine: '1197 cc',
            mileage: '22.0 kmpl',
            insurance: 'Comprehensive (Jun 2025)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Apr 2021'
        },
        location: { city: 'Mumbai', area: 'Andheri' }
    },
    {
        brand: 'Honda',
        model: 'City',
        variant: 'ZX',
        year: 2019,
        price: 1120000,
        fuelType: 'Diesel',
        transmission: 'Manual',
        kilometers: 45000,
        owner: '1st Owner',
        bodyType: 'Sedan',
        color: 'Silver',
        registrationNumber: 'MH03UV3456',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCePy8ObtUlibKuTKx7A87C8_nXNJND2pB61eqyDCje8K0h_f6ZKutEcVw0iwBnVzheZkGDT00Dr3N0uFEjCtU3bMeayUVzyyv8HAJ3xPgovmNzbUPg_Q_KG1NEFbiXlTBIUOeAa9prVEU8mNmr0hZbtPxCzSHka1QE0Bm7d8mHjvm3mhsbKznnAa56-FpE5w0VybAYffHRmvgv-cEsjsFTHPRgBU6UBCORUpV34gB6vtidAVIZEhEDdF6uCwyXHkMWZNT1cy5C3nYs'],
        status: 'sold',
        isCertified: true,
        specifications: {
            engine: '1498 cc',
            mileage: '24.1 kmpl',
            insurance: 'Third Party (Feb 2025)',
            rtoLocation: 'MH-03 (Mumbai)',
            manufacturingDate: 'Aug 2019'
        },
        location: { city: 'Mumbai', area: 'Kurla' }
    },
    {
        brand: 'Hyundai',
        model: 'Creta',
        variant: 'SX',
        year: 2022,
        price: 1490000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        kilometers: 8200,
        owner: '1st Owner',
        bodyType: 'SUV',
        color: 'Blue',
        registrationNumber: 'MH01WX7890',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBVFdZj7djNB7W5Lvrtvs_8toSh8XRbPyAlIgpKCWx1WevoRDCtGNabS0d5wvFpu_rN-Dmue7MZ_oIWTO8JpYstYXaiL3HLQVWfP1SS-tLQFpHqDQc6olXrK2jXvDwqjARWN8hmgtTqluZt7Y1SCzzPJggzdk9oppUSBcAj5Xl8-qwaocwi98MbOxqscOiqbcy8i86Wl8z4-3r9S5oCtz6Z-wcUoXid10kS_sJsLPmLVzhkM07KjV7hkz7MZE6ExC1dlwS13EufkRfw'],
        status: 'on-hold',
        isCertified: true,
        specifications: {
            engine: '1493 cc',
            mileage: '17.0 kmpl',
            insurance: 'Comprehensive (Jul 2025)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Mar 2022'
        },
        location: { city: 'Mumbai', area: 'Chembur' }
    },
    {
        brand: 'Toyota',
        model: 'Fortuner',
        variant: '4x2',
        year: 2018,
        price: 2450000,
        fuelType: 'Diesel',
        transmission: 'Automatic',
        kilometers: 62000,
        owner: '2nd Owner',
        bodyType: 'SUV',
        color: 'Dark Grey',
        registrationNumber: 'MH01YZ2345',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDfIFIFq0Dy9pjSrejKu_-Vb4iqXfXsWsK5u6BBMdfLsfpT2KHUMLpL2sCjbCcQ3s4YvObXit3gCrHDox166j0LVG2sBCc0Wndvsort1y0myKY2jYhDiMpVeh346HQNWit5N2IX-RRmU_-I1CCLihMaN6d9ZUMEv-1tNETCi3w23hYXcKEKdWAMI-BwUP6LMI1bBf6KolXglgYGNxpRO8TS99GIMoc8dgQy7YIbYfRbbLcIsM7X9ym-zmY20SP48umXlSZ8_1JxEoo2'],
        status: 'available',
        isVerified: true,
        specifications: {
            engine: '2755 cc',
            mileage: '10.0 kmpl',
            insurance: 'Comprehensive (Dec 2024)',
            rtoLocation: 'MH-01 (Mumbai)',
            manufacturingDate: 'Nov 2018'
        },
        location: { city: 'Mumbai', area: 'Juhu' }
    }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car');
        console.log('✅ Connected to MongoDB');

        // Clear existing cars
        await Car.deleteMany({});
        console.log('🗑️  Cleared existing cars');

        // Insert new cars
        const insertedCars = await Car.insertMany(cars);
        console.log(`✅ Inserted ${insertedCars.length} cars`);

        console.log('\n📋 Car IDs for reference:');
        insertedCars.forEach((car, index) => {
            console.log(`  ${index + 1}. ${car.title} - ID: ${car._id}`);
        });

        await mongoose.disconnect();
        console.log('\n✅ Database seeded successfully!');
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
}

seed();
