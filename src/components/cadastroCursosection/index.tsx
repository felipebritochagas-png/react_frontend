import styles from "./styles.module.css";
import React from "react";
import { SectionTitle } from "../sectionTitle/index.tsx";
import { InputPadrao } from "../InputPadrao";
import { BotaoPadrao } from "../botaoPadrao/index.tsx";
import { useState, useEffect } from "react";

interface ContainerProps {
    children?: React.ReactNode
    aoAdicionar: (curso: any) => void;
    aoAtualizar: (curso: any) => void;
    cursoEmEdicao: any | null;
}

interface DadosCurso {
    nomecurso: string;
    periodo: string;
}

export function CadastroCursoSection({ children, aoAdicionar, aoAtualizar, cursoEmEdicao }: ContainerProps) {

    const [dadosCurso, setDadosCurso] = useState<DadosCurso>({
        nomecurso: "",
        periodo: ""
    });

    useEffect(() => {
        if (cursoEmEdicao) {
            setDadosCurso({
                nomecurso: cursoEmEdicao.nome,
                periodo: cursoEmEdicao.periodo
            });
        } else {
            setDadosCurso({ nomecurso: "", periodo: "" });
        }
    }, [cursoEmEdicao]);

    const lidarcomMudanca = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setDadosCurso({
            ...dadosCurso,
            [e.target.name]: e.target.value
        });
    };

    const cadastrarCurso = (e: React.FormEvent) => {
        e.preventDefault();

        if (cursoEmEdicao) {
            const cursoAtualizado = {
                id: cursoEmEdicao.id,
                nome: cursoEmEdicao.nome,
                periodo: cursoEmEdicao.periodo,
            };
            console.log("Alteração em formato JSON: \n",
                JSON.stringify(cursoAtualizado, null, 2));

            aoAtualizar(cursoAtualizado);
        } else {
            const cursoNovo = {
                id: Date.now().toString(),
                nome: dadosCurso.nomecurso,
                periodo: dadosCurso.periodo
            }
            console.log("Inclusão em formato JSON : \n"),
                aoAdicionar(cursoNovo);
        }
        if (!cursoEmEdicao) {
            setDadosCurso({ nomecurso: "", periodo: "" })
        }
    }
    return (
        <>
            <section className={styles.Container}>
                <SectionTitle> Cadastrar novo curso </SectionTitle>
                <form
                    className={styles.formularioContainer}
                >
                    <div>
                        <label htmlFor="nomecurso" className={styles.label}> Nome do curso </label>
                        <InputPadrao
                            type="text"
                            id="nomecurso"
                            name="nomecurso"
                            placeholder="Ex: DevOps"
                            value={dadosCurso.nomecurso}
                            onChange={lidarcomMudanca}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="periodo" className={styles.label}>Período</label>
                        <select name="" id="" className={styles.estiloTabela}>
                            <option value="">Selecione um Período</option>
                            <option value="">Matutino</option>
                            <option value="">Vespertino</option>
                            <option value="">Noturno</option>
                            <option value="">Integral</option>
                        </select>
                    </div>

                    <div className={styles.containerBotaoPadrao}>
                        <BotaoPadrao type="submit">
                            {cursoEmEdicao ? 'Salvar Alteração' : 'Inserir Curso'}
                        </BotaoPadrao>
                    </div>
                </form>
            </section>
        </>
    )
}