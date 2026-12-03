import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Fireworks from '../components/fx/Fireworks.jsx'
import NeuralMesh from '../components/fx/NeuralMesh.jsx'
import { Words, useHeroIntro } from '../components/fx/Kinetic.jsx'

// 404: lost in the network. A decoding "404" over a live network, with
// fireworks you can set off by tapping anywhere while you decide where to go.
export function Component() {
  const ref = useRef(null)
  useHeroIntro(ref)
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." path="/404" noindex />
      <section ref={ref} className="bg-navy p-3 sm:p-5">
        <div className="frame flex min-h-[calc(100svh-1.5rem)] flex-col items-center justify-center px-6 py-32 text-center sm:min-h-[calc(100svh-2.5rem)]">
          <NeuralMesh />
          <Fireworks intro={6} auto={2.4} />
          <p aria-hidden="true" className="hx relative font-display text-[9rem] font-semibold leading-none tracking-tighter text-flow sm:text-[16rem]" data-scramble>404</p>
          <h1 className="relative mt-4 text-4xl font-medium tracking-tight text-white sm:text-6xl">
            <Words text="This page got lost in the network" highlight="lost in the network" hlClass="text-flow" />
          </h1>
          <p className="hs relative mt-6 max-w-xl text-lg text-white/75">The link may be old or mistyped. Tap anywhere for fireworks, or take one of these routes instead.</p>
          <div className="hs relative mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-primary">Go to the home page</Link>
            <Link to="/services" className="btn btn-outline-light">Our services</Link>
            <Link to="/contact" className="btn btn-outline-light">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
