import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PainelAlpha() {
    return (
        <div className="sm:py-32">
            <div className="max-w-7xl px-6 lg:px-8">
                
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">Painel Alpha</h2>
                    <p className="mt-2 text-lg/8 text-gray-300"></p>
                </div>
                
                <section className="mx-auto grid gap-10 grid-cols-4 max-w-2xl w-screen border-t border-gray-700 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-450 lg:grid-cols-4">

                    <div className="flex max-w-[400px] h-70 flex-col items-start border-1 border-gray-600 p-5 rounded-2xl bg-gray-900 transition-all">
                        <div className="flex items-center gap-x-4 text-xs">
                            <img className="w-10"
                            alt="Icon"
                            src="../bar-chart_1573395.png"
                            />
                        </div>

                        <div className="group relative grow">
                            <h3 className="mt-3 text-lg/6 font-semibold text-white">
                                <a href="#">
                                    <span className="absolute"></span>
                                    Coletor de Habilitação Radar
                                </a>
                            </h3>
                            <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">Acesse o modulo de consultas habiltação Radar, com buscas unitaria, lote via API e exportação para excel.</p>
                        </div>

                        <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                            <div className="text-sm/6">
                            <Link href="./PainelAlpha/HabilitacaoRadar">
                                <Button className="bg-blue-800 hover:bg-blue-500 transition-all cursor-pointer w-xl max-w-[350px] text-2xl font-bold p-5">Acessar coletor RADAR</Button>
                            </Link>
                            </div>
                        </div>
                    </div>

                    <div className="flex max-w-[400px] h-70 flex-col items-start border-1 border-gray-600 p-5 rounded-2xl bg-gray-900 transition-all">
                        <div className="flex items-center gap-x-4 text-xs">
                            <img className="w-10"
                            alt="Icon"
                            src="../discussion_655664.png"
                            />
                        </div>

                        <div className="group relative grow">
                            <h3 className="mt-3 text-lg/6 font-semibold text-white">
                                <a href="#">
                                    <span className="absolute"></span>
                                    Chamados Internos
                                </a>
                            </h3>
                            <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">Abrir Chamados, acompanhar o status, registar incidentes e solicitaçoes de serviçoes para o time de TI</p>
                        </div>

                        <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                            <div className="text-sm/6">
                                <Button className="bg-blue-800 hover:bg-blue-500 transition-all cursor-pointer w-xl max-w-[350px] text-2xl font-bold p-5">Acessar Central de Chamados</Button>
                            </div>
                        </div>
                    </div>

                    <div className="flex max-w-[400px] h-70 flex-col items-start border-1 border-gray-600 p-5 rounded-2xl bg-gray-900 transition-all">
                        <div className="flex items-center gap-x-4 text-xs">
                            <img className="w-10"
                            alt="Icon"
                            src="../people_10893485.png"
                            />
                        </div>

                        <div className="group relative grow">
                            <h3 className="mt-3 text-lg/6 font-semibold text-white">
                                <a href="#">
                                    <span className="absolute"></span>
                                    Administração de Usuarios
                                </a>
                            </h3>
                            <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">Gerencie contas, permissoes de acesso, perfis e status dos Usuarios do portal</p>
                        </div>

                        <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                            <div className="text-sm/6">
                            <Link href="./PainelAlpha/cadastro">
                                <Button className="bg-blue-800 hover:bg-blue-500 transition-all cursor-pointer w-xl max-w-[350px] text-2xl font-bold p-5">Gerenciar Usuarios</Button>
                            </Link>
                            </div>
                        </div>
                    </div>
    
                </section>
            </div>
        </div>

    )
}