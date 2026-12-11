// Atalhos para os tipos gerados do banco (database.ts, que não se edita à mão) e, quando
// aparecerem, os tipos usados por várias features. Tipo de uma feature só fica na feature.
//   Tables<'cursos'>        a linha da tabela (ou view) cursos
//   TablesInsert<'cursos'>  o que se manda num insert
//   TablesUpdate<'cursos'>  o que se manda num update
//   Enums<'status_turma'>   os valores de um enum do banco
export type {
  CompositeTypes,
  Database,
  Enums,
  Json,
  Tables,
  TablesInsert,
  TablesUpdate,
} from './database';
