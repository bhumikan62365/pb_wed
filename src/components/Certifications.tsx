import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  return (
    <section id="certifications" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05. Certifications"
          title="Certifications & Continuous Learning"
          subtitle="Structured coursework and technical certifications across industry and foundational learning platforms."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((provider, index) => (
            <motion.article
              key={provider.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D0F14] p-6 hover:border-indigo-500/35 transition-colors duration-150"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-300 shrink-0">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {provider.organization}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-zinc-50">
                  {provider.organization}
                </h3>
                <p className="mt-1 text-sm font-medium text-indigo-300">
                  {provider.categoryTitle}
                </p>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {provider.summary}
                </p>
              </div>

              {provider.certificates.length > 0 ? (
                <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                  {provider.certificates.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-center justify-between gap-2 text-sm text-zinc-200"
                    >
                      <span>{cert.title}</span>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.title}`}
                          className="text-indigo-400 hover:text-indigo-300 shrink-0"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs text-zinc-500">
                  Verified issuer track · Individual certificate links can be appended in the portfolio data configuration.
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
