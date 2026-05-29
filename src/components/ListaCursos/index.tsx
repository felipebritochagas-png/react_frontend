import styles from './styles.module.css';
import { InputPadrao } from "../InputPadrao/index.tsx";
import { Pencil } from 'lucide-react';
import { SectionTitle } from '../sectionTitle/index.tsx';

export interface Curso {
    id: string,
    nome: string,
    periodo: string
}

interface ListaCursosProps {
    cursos: Curso[],
    aoEditar: (curso: Curso) => void,
    aoExcluir: (id: string) => void
}

export function ListaCursos({ cursos, aoEditar, aoExcluir }: ListaCursosProps) {
    return (
        <>
            <section className={styles.listaContainer}>
                <SectionTitle>Lista de Cursos</SectionTitle>
                <div className={styles.buscaContainer}>
                    <InputPadrao
                        type="text"
                        placeholder="Buscar Curso pelo nome"
                    />
                </div>
                <table>
                    <thead>
                        <th>Curso</th>
                        <th>Período</th>
                        <th>Ações</th>
                    </thead>
                    <tbody>
                        {cursos.map((curso) => (
                            <tr key={curso.id}>
                                <td>{curso.nome}</td>
                                <td>{curso.periodo}</td>
                                <td>
                                    <button
                                        className={styles.actionButton}
                                        title="Editar"
                                        onClick={() => aoEditar(curso)}
                                    >
                                        <span><Pencil size={18} /></span>
                                    </button>

                                    <button>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </>
    )
}