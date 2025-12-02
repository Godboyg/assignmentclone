import Box from '@/component/Box'
import React from 'react'
// import Header from "../component/Header"
import med1 from "../public/012.png"
import ShopBox from '@/component/ShopBox'
import SmallBox from '@/component/SmallBox'
import Com from '@/component/Com'
import LastCom from '@/component/LastCom'

function page() {
  return (
    <div className=''>
      <div className="w-full h-screen flex items-center justify-center">
        <div className="w-[90%] lg:w-[80%] mt-10 h-[75%] bg-[#0309320A]">
          <div className="relative">
            <div className="lg:w-[50vw] p-1 lg:p-16 h-full">
              <div className="font-bold text-2xl lg:text-4xl">
                <p>Health Desk Clinic:</p> 
                <p>All Natural Supplements</p>
              </div>
              <div className="mt-7">
                <p>Health Care Desk is the premier choice for those seeking wellness through wholesome, superfood-enriched formulas that actually work. Our all-natural, organic health supplements are designed to give your body what it needs to thrive and optimize your health each day!</p>
              </div>
              <div className="rounded-full py-2.5 px-5 w-32 flex items-center justify-center mt-7 bg-[#1A69BE] text-white">
                Shop Now
              </div>
            </div>
            <div className="-mt-5 absolute lg:-right-10 lg:top-0">
              <img src="/pic.png" alt="" className='sm:w-[400px] sm:h-[260px]
               md:w-[600px] md:h-[390px]
               lg:w-[700px] lg:h-[450px]'
              />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[85vh]">
        <div className="w-full flex flex-col items-center justify-center">
          <p className='font-bold text-xl lg:text-3xl'>Nutrition Solutions</p>
          <p className='font-bold text-xl lg:text-3xl'>for Your Complete Well-Being</p>
        </div>
        <div className="flex-1 ml-10 lg:h-[41vh] h-[45vh] mt-20 flex items-center gap-2 overflow-x-auto">
          <Box 
            imge="/012.png"
            text="Weight Loss"
            para="Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you"
          />
           <Box 
            imge="/012.png"
            text="Weight Loss"
            para="Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you"
          />
          <Box 
            imge="/012.png"
            text="Weight Loss"
            para="Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you"
          />
          <Box 
            imge="/012.png"
            text="Weight Loss"
            para="Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you"
          />
          <Box 
            imge="/012.png"
            text="Weight Loss"
            para="Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you"
          />
          <Box 
            imge="/012.png"
            text="Weight Loss"
            para="Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you"
          />
        </div>
      </div>
      <div className="h-screen w-full px-8">
        <div className="">
          <div className="">
            <h2 className='text-2xl font-bold'>Our Best Sellers</h2>
            <p className='mt-5 font-normal tracking-normal ml-3'>Formulated with science-backed all-natural ingredients, our unique supplements support holistic health, healing & wellness.</p>
            <div className="mt-5 flex items-center gap-5">
              <h3 className='font-bold'>Results-Driven</h3>
              <h3 className='relative after:content[""] after:h-full after:w-0.5 after:absolute after:-left-1 after:bg-black font-bold'>All-Natural</h3>
              <h3 className='relative after:content[""] after:h-full after:w-0.5 after:absolute after:-left-1 after:bg-black font-bold'>Non-GMO</h3>
              <h3 className='relative after:content[""] after:h-full after:w-0.5 after:absolute after:-left-1 after:bg-black font-bold'>Cruelty-Free</h3>
            </div>
          </div>
        </div>
        <div className="w-full mt-10 flex gap-3 h-[70vh] flex-wrap overflow-auto">
          <ShopBox img='/58.png' text="Dent Pure" star="/star.png" />
          <ShopBox img='/58.png' text="Dent Pure" star="/star.png" />
          <ShopBox img='/58.png' text="Dent Pure" star="/star.png" />
          <ShopBox img='/58.png' text="Dent Pure" star="/star.png" />
          <ShopBox img='/58.png' text="Dent Pure" star="/star.png" />
          <ShopBox img='/58.png' text="Dent Pure" star="/star.png" />
        </div>
      </div>
      <div className="h-screen w-full">
        <div className="w-full h-[50%] mt-8 flex items-center justify-center">
          <div className="h-full lg:w-[80%] w-full flex flex-col items-center justify-around bg-green-500"
        style={
          {
            backgroundImage: `url('/bgphoto.png')`
          }
        }>
          <div className="">
            <h1 className='font-bold text-center text-2xl'>A Brand That You Can Trust</h1>
            <p className='text-center'>Our results-driven supplements are made with premium & safe ingredients</p>
          </div>
          <div className="flex gap-3">
            <SmallBox img='/pic1.png' text="All Natural"/>
            <SmallBox img='/pic2.png' text="Cruelty-Free"/>
            <SmallBox img='/pic3.png' text="Money-back Guarantee"/>
            <SmallBox img='/pic4.png' text="Giving back"/>
            <SmallBox img='/pic6.png' text="Non-GMO"/>
          </div>
          </div>
        </div>
        <div className="text-center w-full mt-10">
          <h1 className='font-bold text-3xl'>Health Care Desk</h1>
          <h1 className='font-bold text-3xl'>The Future Of Smart Health</h1>
        </div>
        <div className="w-full flex items-center justify-center">
          <div className="w-[70%]">
            <p className='font-light mt-5 text-gray-600'>At Health Care Desk, we are committed to producing supplements that harness the power of all-natural superfoods. Our products help support the body's natural processes, improving our customers' quality of life.</p>
          </div>
        </div>
        <div className="">
          <Com 
           img='/compic1.png' 
           heading="100% Natural Components" 
           subHeading="Nature-Powered Wellness You Can Trust" 
           text="We harness the goodness of nature to create supplements enriched with premium, research-backed superfood extracts. Each formula is carefully crafted to promote overall vitality and deliver proven health benefits. At Health Desk Care, we uphold the highest standards of quality, safety, and regulatory compliance, ensuring every product you choose is both effective and trustworthy."
           />
        </div>
        <div className="w-full lg:h-[50vh] h-[40vh] flex items-center justify-center">
          <div className="lg:w-[70%] w-[80%] h-full flex gap-10 items-center justify-between">
            <div className="lg:w-[50%] w-full">
              <h1 className='font-bold lg:text-2xl text-xl'>Research-Backed Formulations</h1>
              <h3>Formulated with Clinically Tested Ingredients</h3>
              <div className="">
                <p className='text-gray-600 mt-8'>We combine the expertise of our physicians with the latest health data and medical research, ensuring every supplement is thoughtfully formulated for maximum benefit.</p>
              </div>
              <div className="mt-10">
                <div className="flex hover:cursor-pointer border border-blue-500 gap-1 text-blue-500 items-center justify-center h-8 w-36">
                    <p>Learn</p>
                    <p>More</p>
                </div>
            </div>
            </div>
            <div className="lg:w-[50%] w-full flex items-center justify-center">
              <div className="w-[75%] h-[80%]">
                <img src="/compic2.png" alt="" className='object-cover'/>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <Com 
           img='/compic3.png' 
           heading="Eco-Conscious Manufacturing" 
           subHeading="Sustainable from Source to Shelf" 
           text="Our supplements are crafted in certified facilities that meet and exceed industry standards — ensuring exceptional quality while minimizing environmental impact. Through eco-friendly processes and a commitment to reducing our carbon footprint, we create wellness solutions that are as good for the planet as they are for you."
           />
        </div>
        <div className="w-full lg:h-[55vh] h-[75vh] mt-5 lg:mt-0 flex items-center justify-center"
        style={{
          backgroundImage: `url(/compic4.png)`
        }}>
          <div className="w-[90%] flex flex-col items-center justify-around gap-14">
            <div className="">
              <h1 className='font-bold text-2xl text-center text-white'>Our Charitable Initiatives</h1>
              <h1 className='font-bold text-2xl text-center text-white'>Health Care Desk Gives Back</h1>
              <p className='text-white font-light mt-5'>At Health Care Desk, a portion of our profits are committed to supporting charities and global health research initiatives.</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8">
              <div className="h-14 w-34 flex items-center justify-center"><img src="/img1.png" alt="" /></div>
              <div className="h-14 w-34 flex items-center justify-center"><img src="/img2.png" alt="" /></div>
              <div className="h-14 w-34 flex items-center justify-center"><img src="/img3.png" alt="" /></div>
              <div className="h-14 w-34 flex items-center justify-center"><img src="/img4.png" alt="" /></div>
              <div className="h-14 w-34 flex items-center justify-center"><img src="/img5.png" alt="" /></div>
            </div>
          </div>
        </div>
        <div className="h-screen w-full">
          <div className="text-center mt-20">
            <h1 className='font-bold text-3xl'>Verified Customer Testimonials</h1>
            <div className="flex items-center justify-center mt-20">
              <div className="lg:w-[80%] w-[95%] flex lg:gap-5 gap-7 flex-wrap">
                <LastCom img='/last1.png' heading="TestoBites" text="TestoBites has been a game changer when it comes to my stamina and energy levels. I can truly feel a difference in my sex drive and virility as well. Highly recommended." name="- Ryan R."/>
                <LastCom img='/last2.png' heading="Vita Renew" text="My pain therapist recommended this product to me and I was surprised by how well it worked. I can see a marked improvement in my Skin Care." name="- Jamie Fields"/>
                <LastCom img='/last3.png' heading="Nerve Freedom" text="I have been an RN for 20 years and love helping people find solutions to their health issues.NF Product is the best natural product for neuropathy pain hands down." name="- Anonymous"/>
              </div>
            </div>
            <div className="mt-15 w-full flex items-center justify-center">
              <img src="/730.png" alt="" className='hover:cursor-pointer'/>
            </div>
            <div className="w-full flex flex-col gap-5 items-center justify-center">
                <div className="flex hover:cursor-pointer border border-blue-500 gap-1 text-blue-500 items-center justify-center h-8 w-36">
                    <p>Follow</p>
                    <p>Us</p>
                </div>
                <div className="">
                  <img src="/frame.png" alt="" className='w-40'/>
                </div>
            </div>
          </div>
          <div className="w-full bg-[#F2F3F5] mt-20 lg:h-[50vh] h-full flex items-center justify-center">
            <div className="w-[80%] lg:h-[30%] h-full flex lg:flex-row flex-col items-center justify-between">
              <div className="lg:w-[30%] w-full -ml-5 h-full">
                <h2 className='font-bold text-2xl'>Have a Questions?</h2>
                <p className='mt-5 text-gray-600'>Check out our FAQs where we answer the most commonly asked questions</p>
                <div className="mt-5">
                  <div className="flex items-center justify-center h-8 w-26 text-blue-500
                   border-blue-500 border">
                    Read FAQs
                  </div>
                </div>
              </div>
              <div className="lg:w-[30%] w-full h-full">
                <h2 className='font-bold text-2xl'>Connect With Us</h2>
                <p className='mt-5 text-gray-600'>Enjoy free shipping for all orders.</p>
                <p className='font-bold mt-5'>1-800-822-7777</p>
              </div>
              <div className="lg:w-[30%] w-full h-full -mr-25">
                <h2 className='font-bold text-2xl'>We're Social</h2>
                <p className='font-light text-gray-600'>Like us, love us, follow us!</p>
              </div>
            </div>
          </div>
          <div className="w-full lg:h-[17vh] h-[30vh] bg-[#1A69BE] flex items-center justify-center">
            <div className="w-[80%] flex lg:flex-row flex-col items-center justify-center gap-15">
              <div className="">
                <h1 className='text-white font-bold text-2xl'>Let's Grow Together</h1>
                <p className='text-white'>We'll keep it simple. Only the news and updates you need.</p>
              </div>
              <div className="flex">
                <input type="text" placeholder='Please Enter Your Email' className='lg:w-[30vw] w-[50vw] py-1 px-3 text-white border border-white outline-none h-[6vh]'/>
                <div className="flex items-center justify-center lg:h-[6vh] lg:w-[9vw] h-[6vh] w-[16vw] text-black font-bold bg-white">
                  Submit
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:h-[40vh] h-[40vh] mt-3 bg-[#FAFAFA] flex lg:flex-row flex-col items-center justify-center">
            <div className="w-[30%] flex flex-col items-center">
              <div className="w-[70%]">
                <div className="">
                  <img src="/onelast.png" alt="" />
                </div>
                <div className="flex flex-col items-start">
                  <p className='font-light text-center'>Address: 7823 Red Oak Trail, Austin</p>
                  <p className='font-light text-center'>TX, 78745, United States</p>
                  <p className='font-light text-center'>Phone: (512) 555-2376</p>
                  <p className='font-light text-center'>Email: Ereforce@outlook.com</p>
                </div>
              </div>
            </div>
            <div className="w-[70%] hidden lg:block py-10 px-15 relative after:content-[''] after:h-full after:absolute
            after:top-0 after:left-0 after:w-0.5 after:rounded-md after:bg-black">
              <div className="">
                <h1 className='font-bold text-blue-600'>Our Products</h1>
              </div>
              <div className="flex items-center gap-20 mt-3">
                <div className="flex flex-col gap-1">
                  <p className='text-gray-600'>Vita Renew</p>
                  <p className='text-gray-600'>Testobites</p>
                  <p className='text-gray-600'>Audizen</p>
                  <p className='text-gray-600'>Nerve Flow</p>
                  <p className='text-gray-600'>Uro flow</p>
                </div>
                <div className="flex gap-15">
                  <div className="flex flex-col gap-1">
                  <p className='text-gray-600'>Vita Renew</p>
                  <p className='text-gray-600'>Testobites</p>
                  <p className='text-gray-600'>Audizen</p>
                  <p className='text-gray-600'>Nerve Flow</p>
                  <p className='text-gray-600'>Uro flow</p>
                </div>
                  <div className="flex flex-col gap-1">
                  <p className='text-gray-600'>Vita Renew</p>
                  <p className='text-gray-600'>Testobites</p>
                  <p className='text-gray-600'>Audizen</p>
                  <p className='text-gray-600'>Nerve Flow</p>
                  <p className='text-gray-600'>Uro flow</p>
                </div>
                  <div className="flex flex-col gap-1">
                  <p className='text-gray-600'>Vita Renew</p>
                  <p className='text-gray-600'>Testobites</p>
                  <p className='text-gray-600'>Audizen</p>
                  <p className='text-gray-600'>Nerve Flow</p>
                  <p className='text-gray-600'>Uro flow</p>
                </div>
                  <div className="flex flex-col gap-1">
                  <p className='text-gray-600'>Vita Renew</p>
                  <p className='text-gray-600'>Testobites</p>
                  <p className='text-gray-600'>Audizen</p>
                  <p className='text-gray-600'>Nerve Flow</p>
                  <p className='text-gray-600'>Uro flow</p>
                </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:h-[25vh] h-[35vh] bg-[#E7E6E6] flex items-center justify-center">
            <div className="w-[85%] h-[85%]">
              <div className="text-center lg:text-[1.1vw] text-[2.5vw] text-gray-600">
                <p>These statements have not been evaluated by the Food and Drug Administration</p>
                <p>These products are not intended to diagnose, treat, cure or prevent any disease. Individual results may vary.</p>
              </div>
              <div className="w-full flex items-center justify-center">
                <div className="mt-3">
                  <img src="/lastone.png" alt="" />
                </div>
              </div>
              <div className="w-full mt-5 flex items-center lg:justify-between justify-center">
                <div className="">
                  <p className='text-gray-700 lg:text-[1vw] text-[2vw]'>© 2025, Health Desk Clinic. All Rights Reserved.</p>
                </div>
                <div className="flex items-center gap-5">
                  <p className='lg:text-[1vw] text-[1.5vw] '>Terms And Conditions</p>
                  <p className='lg:text-[1vw] text-[1.5vw] after:content-[""] after:absolute relative after:top-0 after:-left-2.5 after:w-0.5 after:rounded-md after:h-full after:bg-black'>Privacy Policy</p>
                  <p className='lg:text-[1vw] text-[1.5vw] after:content-[""] after:absolute relative after:top-0 after:-left-2.5 after:w-0.5 after:rounded-md after:h-full after:bg-black'>Contact Us</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page