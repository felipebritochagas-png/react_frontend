import { HomeIcon } from "lucide-react";
import styles from "./styles.module.css"
import { Container } from "../../components/Container/index.tsx"
import { BotaoPadrao } from "../../components/botaoPadrao/index.tsx";
import { Header } from "../../components/header/index.tsx";
import { CadastroCursoSection } from "../../components/cadastroCursosection/index.tsx";
import { SectionTitle } from "../../components/sectionTitle/index.tsx";
import { InputPadrao } from "../../components/InputPadrao/index.tsx";
import { ListaCursos, type Curso } from "../../components/ListaCursos/index.tsx";
import { useState, useEffect } from "react";

export function Home() {

    const [cursoEmEdicao, setCursoEmEdicao] = useState<Curso | null>(null);
    const [cursos, setCursos] = useState<Curso[]>(() => {
        const cursosSalvos = localStorage.getItem('cursosLocalStorage');
        if (cursosSalvos) {
            return JSON.parse(cursosSalvos);
        }
        return [];
    });


    useEffect(() => {
        localStorage.setItem('cursosLocalStorage', JSON.stringify(cursos))
    }, [cursos])

    const adicionarCurso = (novoCurso: Curso) => {

        setCursos((cursosAtuais) => {

            const maiorIdAtual = cursosAtuais.length > 0 ?
                Math.max(...cursosAtuais.map(curso => Number(curso.id))) : 0;

            const cursoFinal = { ...novoCurso, id: String(maiorIdAtual + 1) };

            return [...cursosAtuais, cursoFinal]
        });

    };

    const atualizarCurso = (cursoAtualizado: Curso) => {
        setCursos((cursosAtuais) => {
            return cursosAtuais.map((curso) => {
                return curso.id === cursoAtualizado.id ? cursoAtualizado : curso
            })
        });
        setCursoEmEdicao(null);
    }

    const excluirCurso = (idParaExcluir: string) => {
        setCursos((cursosAtuais) => {
            return cursosAtuais.filter(curso => curso.id !== idParaExcluir)
        })
    }
    return (
        <>
            <Header> Cadastro de curso e Período </Header>
            <body>
                <CadastroCursoSection
                    aoAdicionar={adicionarCurso}
                    aoAtualizar={atualizarCurso}
                    cursoEmEdicao={cursoEmEdicao}>
                    <Container>
                        <BotaoPadrao> Inserir Curso</BotaoPadrao>
                    </Container>
                </CadastroCursoSection>
                <ListaCursos
                    cursos={cursos}
                    aoEditar={atualizarCurso}
                    aoExcluir={excluirCurso}
                >
                </ListaCursos>
            </body>

        </>
    )
}