// GERADO, não editar; rode pnpm gen:types
//
// Tipos do banco foca-dev, gerados pelo scripts/gen-types.mjs com o supabase gen types
// typescript. Gere de novo depois de cada mudança no banco.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      alertas_push: {
        Row: {
          criado_em: string
          email_enviado_em: string | null
          email_erro: string | null
          id: number
          mais_antiga: string
          paradas: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          email_enviado_em?: string | null
          email_erro?: string | null
          id?: never
          mais_antiga: string
          paradas: number
        }
        Update: {
          criado_em?: string
          email_enviado_em?: string | null
          email_erro?: string | null
          id?: never
          mais_antiga?: string
          paradas?: number
        }
        Relationships: []
      }
      alpaclass_acessos: {
        Row: {
          atualizado_em: string
          compra_id: string
          congelado_em: string | null
          congelar_desde: string | null
          criado_em: string
          cursos_ids: number[]
          detalhe: string | null
          email: string
          entrega_id: number | null
          estado: string
          id: string
          id_produto_woo: string | null
          liberado_em: string | null
          motivo_congelar: string | null
          prazo_ate: string
          proxima_tentativa_em: string
          reservado_ate: string | null
          telefone: string | null
          tentativas: number
          tipo: string
          ultimo_erro: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          compra_id: string
          congelado_em?: string | null
          congelar_desde?: string | null
          criado_em?: string
          cursos_ids?: number[]
          detalhe?: string | null
          email: string
          entrega_id?: number | null
          estado?: string
          id?: string
          id_produto_woo?: string | null
          liberado_em?: string | null
          motivo_congelar?: string | null
          prazo_ate: string
          proxima_tentativa_em?: string
          reservado_ate?: string | null
          telefone?: string | null
          tentativas?: number
          tipo: string
          ultimo_erro?: string | null
        }
        Update: {
          atualizado_em?: string
          compra_id?: string
          congelado_em?: string | null
          congelar_desde?: string | null
          criado_em?: string
          cursos_ids?: number[]
          detalhe?: string | null
          email?: string
          entrega_id?: number | null
          estado?: string
          id?: string
          id_produto_woo?: string | null
          liberado_em?: string | null
          motivo_congelar?: string | null
          prazo_ate?: string
          proxima_tentativa_em?: string
          reservado_ate?: string | null
          telefone?: string | null
          tentativas?: number
          tipo?: string
          ultimo_erro?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alpaclass_acessos_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: true
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
        ]
      }
      alpaclass_alunos: {
        Row: {
          alpaclass_criado_em: string | null
          aluno_id: number | null
          anonimizado_em: string | null
          apagado_em: string | null
          atualizado_em: string
          criado_em: string
          criado_pelo_foca: boolean | null
          email: string
          limpeza_erro: string | null
          limpeza_por: string | null
          limpeza_proxima_em: string
          limpeza_status: string
          limpeza_tentativas: number
          nome: string | null
          ultimo_acesso_em: string | null
          ultimo_acesso_lido_em: string | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          alpaclass_criado_em?: string | null
          aluno_id?: number | null
          anonimizado_em?: string | null
          apagado_em?: string | null
          atualizado_em?: string
          criado_em?: string
          criado_pelo_foca?: boolean | null
          email: string
          limpeza_erro?: string | null
          limpeza_por?: string | null
          limpeza_proxima_em?: string
          limpeza_status?: string
          limpeza_tentativas?: number
          nome?: string | null
          ultimo_acesso_em?: string | null
          ultimo_acesso_lido_em?: string | null
          usuario_id?: string | null
        }
        Update: {
          alpaclass_criado_em?: string | null
          aluno_id?: number | null
          anonimizado_em?: string | null
          apagado_em?: string | null
          atualizado_em?: string
          criado_em?: string
          criado_pelo_foca?: boolean | null
          email?: string
          limpeza_erro?: string | null
          limpeza_por?: string | null
          limpeza_proxima_em?: string
          limpeza_status?: string
          limpeza_tentativas?: number
          nome?: string | null
          ultimo_acesso_em?: string | null
          ultimo_acesso_lido_em?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alpaclass_alunos_limpeza_por_fkey"
            columns: ["limpeza_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alpaclass_alunos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      alpaclass_estado: {
        Row: {
          alerta_enviado_em: string | null
          assumiu_em: string | null
          executando_ate: string | null
          linha_unica: boolean
          pausada_em: string | null
          pausada_motivo: string | null
          ultima_execucao_em: string | null
          ultima_execucao_resumo: Json | null
          ultima_rotina_dia: string | null
          ultima_rotina_resumo: Json | null
        }
        ComputedFields: never
        Insert: {
          alerta_enviado_em?: string | null
          assumiu_em?: string | null
          executando_ate?: string | null
          linha_unica?: boolean
          pausada_em?: string | null
          pausada_motivo?: string | null
          ultima_execucao_em?: string | null
          ultima_execucao_resumo?: Json | null
          ultima_rotina_dia?: string | null
          ultima_rotina_resumo?: Json | null
        }
        Update: {
          alerta_enviado_em?: string | null
          assumiu_em?: string | null
          executando_ate?: string | null
          linha_unica?: boolean
          pausada_em?: string | null
          pausada_motivo?: string | null
          ultima_execucao_em?: string | null
          ultima_execucao_resumo?: Json | null
          ultima_rotina_dia?: string | null
          ultima_rotina_resumo?: Json | null
        }
        Relationships: []
      }
      alpaclass_produtos: {
        Row: {
          alvo: string
          atualizado_em: string
          atualizado_por: string | null
          criado_em: string
          cursos_ids: number[]
          entrega_divergente: string | null
          entrega_id: number | null
          id_produto_woo: string
          item_id: string | null
          no_catalogo: boolean
          tipo: string
        }
        ComputedFields: never
        Insert: {
          alvo: string
          atualizado_em?: string
          atualizado_por?: string | null
          criado_em?: string
          cursos_ids?: number[]
          entrega_divergente?: string | null
          entrega_id?: number | null
          id_produto_woo: string
          item_id?: string | null
          no_catalogo?: boolean
          tipo: string
        }
        Update: {
          alvo?: string
          atualizado_em?: string
          atualizado_por?: string | null
          criado_em?: string
          cursos_ids?: number[]
          entrega_divergente?: string | null
          entrega_id?: number | null
          id_produto_woo?: string
          item_id?: string | null
          no_catalogo?: boolean
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "alpaclass_produtos_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      apostilas_avulsas: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          capa: string | null
          capa_original: string | null
          capa_reduzida: string | null
          capa_reenvio: string | null
          categoria_id: string | null
          criado_em: string
          criado_por: string | null
          descricao: string | null
          id: string
          id_produto_hotmart_certificado: string | null
          id_produto_woo: string | null
          link_hotmart_certificado: string | null
          link_woo: string | null
          oferta_hotmart_certificado: string | null
          pdf_enviado_em: string | null
          pdf_path: string | null
          pdf_tamanho: number | null
          preco_site: number
          situacao: string
          titulo: string
          usar_capa_reduzida: boolean
          venda_hotmart_ativa: boolean
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          capa?: string | null
          capa_original?: string | null
          capa_reduzida?: string | null
          capa_reenvio?: string | null
          categoria_id?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          id?: string
          id_produto_hotmart_certificado?: string | null
          id_produto_woo?: string | null
          link_hotmart_certificado?: string | null
          link_woo?: string | null
          oferta_hotmart_certificado?: string | null
          pdf_enviado_em?: string | null
          pdf_path?: string | null
          pdf_tamanho?: number | null
          preco_site?: number
          situacao?: string
          titulo: string
          usar_capa_reduzida?: boolean
          venda_hotmart_ativa?: boolean
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          capa?: string | null
          capa_original?: string | null
          capa_reduzida?: string | null
          capa_reenvio?: string | null
          categoria_id?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          id?: string
          id_produto_hotmart_certificado?: string | null
          id_produto_woo?: string | null
          link_hotmart_certificado?: string | null
          link_woo?: string | null
          oferta_hotmart_certificado?: string | null
          pdf_enviado_em?: string | null
          pdf_path?: string | null
          pdf_tamanho?: number | null
          preco_site?: number
          situacao?: string
          titulo?: string
          usar_capa_reduzida?: boolean
          venda_hotmart_ativa?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "apostilas_avulsas_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apostilas_avulsas_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apostilas_avulsas_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_categorias_abertas"
            referencedColumns: ["categoria_id"]
          },
          {
            foreignKeyName: "apostilas_avulsas_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      apostilas_leituras: {
        Row: {
          acao: string
          apostila_id: string
          criado_em: string
          id: number
          motivo: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          apostila_id: string
          criado_em?: string
          id?: never
          motivo: string
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          apostila_id?: string
          criado_em?: string
          id?: never
          motivo?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apostilas_leituras_apostila_id_fkey"
            columns: ["apostila_id"]
            isOneToOne: false
            referencedRelation: "apostilas_avulsas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apostilas_leituras_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      apple_notificacoes: {
        Row: {
          ambiente: string | null
          notification_uuid: string
          payload: NonNullable<Json>
          processado_em: string | null
          produto: string | null
          recebido_em: string
          resultado: string | null
          subtipo: string | null
          tipo: string | null
          transacao_original: string | null
        }
        ComputedFields: never
        Insert: {
          ambiente?: string | null
          notification_uuid: string
          payload: NonNullable<Json>
          processado_em?: string | null
          produto?: string | null
          recebido_em?: string
          resultado?: string | null
          subtipo?: string | null
          tipo?: string | null
          transacao_original?: string | null
        }
        Update: {
          ambiente?: string | null
          notification_uuid?: string
          payload?: NonNullable<Json>
          processado_em?: string | null
          produto?: string | null
          recebido_em?: string
          resultado?: string | null
          subtipo?: string | null
          tipo?: string | null
          transacao_original?: string | null
        }
        Relationships: []
      }
      apple_tokens: {
        Row: {
          atualizado_em: string
          criado_em: string
          refresh_token_cifrado: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          criado_em?: string
          refresh_token_cifrado: string
          usuario_id: string
        }
        Update: {
          atualizado_em?: string
          criado_em?: string
          refresh_token_cifrado?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "apple_tokens_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: true
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      assinaturas: {
        Row: {
          codigo_assinante_externo: string | null
          criado_em: string
          dias_devolvidos: string
          email_comprador: string | null
          expira_em: string | null
          gateway: string | null
          id: string
          origem_campanha: string | null
          origem_em: string | null
          origem_grau: string | null
          origem_push: string | null
          pagamento_confirmado_em: string | null
          plano: string | null
          plano_id: string | null
          proxima_concessao_em: string | null
          status: string
          teste_cancelado_em: string | null
          teste_iniciado_em: string | null
          transacao_externa: string | null
          trial_ate: string | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          codigo_assinante_externo?: string | null
          criado_em?: string
          dias_devolvidos?: string
          email_comprador?: string | null
          expira_em?: string | null
          gateway?: string | null
          id?: string
          origem_campanha?: string | null
          origem_em?: string | null
          origem_grau?: string | null
          origem_push?: string | null
          pagamento_confirmado_em?: string | null
          plano?: string | null
          plano_id?: string | null
          proxima_concessao_em?: string | null
          status?: string
          teste_cancelado_em?: string | null
          teste_iniciado_em?: string | null
          transacao_externa?: string | null
          trial_ate?: string | null
          usuario_id?: string | null
        }
        Update: {
          codigo_assinante_externo?: string | null
          criado_em?: string
          dias_devolvidos?: string
          email_comprador?: string | null
          expira_em?: string | null
          gateway?: string | null
          id?: string
          origem_campanha?: string | null
          origem_em?: string | null
          origem_grau?: string | null
          origem_push?: string | null
          pagamento_confirmado_em?: string | null
          plano?: string | null
          plano_id?: string | null
          proxima_concessao_em?: string | null
          status?: string
          teste_cancelado_em?: string | null
          teste_iniciado_em?: string | null
          transacao_externa?: string | null
          trial_ate?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assinaturas_origem_push_fkey"
            columns: ["origem_push"]
            isOneToOne: false
            referencedRelation: "avisos_admin"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assinaturas_origem_push_fkey"
            columns: ["origem_push"]
            isOneToOne: false
            referencedRelation: "relatorio_pushes"
            referencedColumns: ["aviso_id"]
          },
          {
            foreignKeyName: "assinaturas_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assinaturas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      assinaturas_cobrancas: {
        Row: {
          assinatura_id: string | null
          cobrada_em: string
          criado_em: string
          gateway: string
          id: string
          interna: boolean
          parcela: boolean
          periodo_ate: string | null
          plano_id: string | null
          tipo: string
          usuario_id: string | null
          valor: number | null
          veio_do_teste: boolean
        }
        ComputedFields: never
        Insert: {
          assinatura_id?: string | null
          cobrada_em: string
          criado_em?: string
          gateway: string
          id?: string
          interna?: boolean
          parcela?: boolean
          periodo_ate?: string | null
          plano_id?: string | null
          tipo: string
          usuario_id?: string | null
          valor?: number | null
          veio_do_teste?: boolean
        }
        Update: {
          assinatura_id?: string | null
          cobrada_em?: string
          criado_em?: string
          gateway?: string
          id?: string
          interna?: boolean
          parcela?: boolean
          periodo_ate?: string | null
          plano_id?: string | null
          tipo?: string
          usuario_id?: string | null
          valor?: number | null
          veio_do_teste?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "assinaturas_cobrancas_assinatura_id_fkey"
            columns: ["assinatura_id"]
            isOneToOne: false
            referencedRelation: "assinaturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assinaturas_cobrancas_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assinaturas_cobrancas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      avisos_admin: {
        Row: {
          atualizado_em: string
          atualizado_por: string | null
          chave_auto: string | null
          corpo: string
          criado_em: string
          criado_por: string | null
          enviada_em: string | null
          id: string
          link: string | null
          origem: string
          publico: NonNullable<Json>
          push_para_todos: boolean
          titulo: string
          total_destinatarios: number | null
          total_push_enviado: number | null
          total_push_falhas: number | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          atualizado_por?: string | null
          chave_auto?: string | null
          corpo: string
          criado_em?: string
          criado_por?: string | null
          enviada_em?: string | null
          id?: string
          link?: string | null
          origem?: string
          publico?: NonNullable<Json>
          push_para_todos?: boolean
          titulo: string
          total_destinatarios?: number | null
          total_push_enviado?: number | null
          total_push_falhas?: number | null
        }
        Update: {
          atualizado_em?: string
          atualizado_por?: string | null
          chave_auto?: string | null
          corpo?: string
          criado_em?: string
          criado_por?: string | null
          enviada_em?: string | null
          id?: string
          link?: string | null
          origem?: string
          publico?: NonNullable<Json>
          push_para_todos?: boolean
          titulo?: string
          total_destinatarios?: number | null
          total_push_enviado?: number | null
          total_push_falhas?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "notificacoes_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notificacoes_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      avisos_novo_na_area: {
        Row: {
          avisados: number
          concluido_em: string | null
          conteudo_id: string
          pedido_em: string
          ultimo_usuario: string | null
        }
        ComputedFields: never
        Insert: {
          avisados?: number
          concluido_em?: string | null
          conteudo_id: string
          pedido_em?: string
          ultimo_usuario?: string | null
        }
        Update: {
          avisados?: number
          concluido_em?: string | null
          conteudo_id?: string
          pedido_em?: string
          ultimo_usuario?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "avisos_novo_na_area_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avisos_novo_na_area_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avisos_novo_na_area_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "avisos_novo_na_area_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
        ]
      }
      capas_reducao_execucoes: {
        Row: {
          falhas: NonNullable<Json>
          finalizada_em: string | null
          id: string
          iniciada_em: string
          iniciada_por: string | null
          modo: string
          pendentes_no_inicio: NonNullable<Json>
          situacao: string
          situacao_no_fim: Json | null
          totais: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          falhas?: NonNullable<Json>
          finalizada_em?: string | null
          id?: string
          iniciada_em?: string
          iniciada_por?: string | null
          modo: string
          pendentes_no_inicio?: NonNullable<Json>
          situacao?: string
          situacao_no_fim?: Json | null
          totais?: NonNullable<Json>
        }
        Update: {
          falhas?: NonNullable<Json>
          finalizada_em?: string | null
          id?: string
          iniciada_em?: string
          iniciada_por?: string | null
          modo?: string
          pendentes_no_inicio?: NonNullable<Json>
          situacao?: string
          situacao_no_fim?: Json | null
          totais?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "capas_reducao_execucoes_iniciada_por_fkey"
            columns: ["iniciada_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      categorias: {
        Row: {
          ativo: boolean
          atualizado_em: string | null
          atualizado_por: string | null
          criado_por: string | null
          id: string
          nome: string
          ordem: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_por?: string | null
          id?: string
          nome: string
          ordem?: number | null
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_por?: string | null
          id?: string
          nome?: string
          ordem?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "categorias_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "categorias_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      certificados: {
        Row: {
          apostila_id: string | null
          arquivo_path: string | null
          assinatura_id: string | null
          codigo: string | null
          compra_id: string | null
          conteudo_id: string | null
          criado_em: string
          documento_numero: string | null
          documento_tipo: string | null
          email_enviado_em: string | null
          emitido_em: string | null
          erro: string | null
          id: string
          identidade_editada_em: string | null
          identidade_editada_por: string | null
          legado_certificado_id: string | null
          nome: string | null
          origem: string
          periodo_fim: string | null
          periodo_inicio: string | null
          reemissoes: number
          reemitido_em: string | null
          revogado_em: string | null
          status: string
          turma_id: string | null
          usuario_id: string | null
          produto: Json | null
          situacao: string | null
        }
        ComputedFields: "produto" | "situacao"
        Insert: {
          apostila_id?: string | null
          arquivo_path?: string | null
          assinatura_id?: string | null
          codigo?: string | null
          compra_id?: string | null
          conteudo_id?: string | null
          criado_em?: string
          documento_numero?: string | null
          documento_tipo?: string | null
          email_enviado_em?: string | null
          emitido_em?: string | null
          erro?: string | null
          id?: string
          identidade_editada_em?: string | null
          identidade_editada_por?: string | null
          legado_certificado_id?: string | null
          nome?: string | null
          origem?: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          reemissoes?: number
          reemitido_em?: string | null
          revogado_em?: string | null
          status?: string
          turma_id?: string | null
          usuario_id?: string | null
        }
        Update: {
          apostila_id?: string | null
          arquivo_path?: string | null
          assinatura_id?: string | null
          codigo?: string | null
          compra_id?: string | null
          conteudo_id?: string | null
          criado_em?: string
          documento_numero?: string | null
          documento_tipo?: string | null
          email_enviado_em?: string | null
          emitido_em?: string | null
          erro?: string | null
          id?: string
          identidade_editada_em?: string | null
          identidade_editada_por?: string | null
          legado_certificado_id?: string | null
          nome?: string | null
          origem?: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          reemissoes?: number
          reemitido_em?: string | null
          revogado_em?: string | null
          status?: string
          turma_id?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "certificados_apostila_id_fkey"
            columns: ["apostila_id"]
            isOneToOne: false
            referencedRelation: "apostilas_avulsas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_assinatura_id_fkey"
            columns: ["assinatura_id"]
            isOneToOne: false
            referencedRelation: "assinaturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: true
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "certificados_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "certificados_legado_certificado_id_fkey"
            columns: ["legado_certificado_id"]
            isOneToOne: true
            referencedRelation: "legado_certificados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["turma_id"]
          },
          {
            foreignKeyName: "certificados_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_turmas_estado"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      certificados_downloads: {
        Row: {
          acao: string
          canal: string
          certificado_id: string
          criado_em: string
          id: number
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          canal: string
          certificado_id: string
          criado_em?: string
          id?: never
          usuario_id: string
        }
        Update: {
          acao?: string
          canal?: string
          certificado_id?: string
          criado_em?: string
          id?: never
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificados_downloads_certificado_id_fkey"
            columns: ["certificado_id"]
            isOneToOne: false
            referencedRelation: "certificados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_downloads_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      certificados_professor: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          carga_horaria: number
          codigo: string
          conteudo_id: string | null
          criado_por: string | null
          data_impressa: string
          documento: string | null
          emitido_em: string
          id: string
          modelo_id: string | null
          nome: string
          papel: string
          pdf_path: string | null
          professor_id: string | null
          programa: NonNullable<Json>
          reemissoes: number
          reemitido_em: string | null
          titulo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          carga_horaria?: number
          codigo: string
          conteudo_id?: string | null
          criado_por?: string | null
          data_impressa: string
          documento?: string | null
          emitido_em?: string
          id?: string
          modelo_id?: string | null
          nome: string
          papel: string
          pdf_path?: string | null
          professor_id?: string | null
          programa?: NonNullable<Json>
          reemissoes?: number
          reemitido_em?: string | null
          titulo: string
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          carga_horaria?: number
          codigo?: string
          conteudo_id?: string | null
          criado_por?: string | null
          data_impressa?: string
          documento?: string | null
          emitido_em?: string
          id?: string
          modelo_id?: string | null
          nome?: string
          papel?: string
          pdf_path?: string | null
          professor_id?: string | null
          programa?: NonNullable<Json>
          reemissoes?: number
          reemitido_em?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificados_professor_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_professor_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_professor_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_professor_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "certificados_professor_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "certificados_professor_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_professor_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "modelos_professor"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_professor_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "professores"
            referencedColumns: ["id"]
          },
        ]
      }
      cliques_campanha: {
        Row: {
          campanha: string
          criado_em: string
          destino: string | null
          familia: string
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          id: number
          ip: unknown
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          campanha: string
          criado_em?: string
          destino?: string | null
          familia: string
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          id?: never
          ip: unknown
          user_agent?: string | null
        }
        Update: {
          campanha?: string
          criado_em?: string
          destino?: string | null
          familia?: string
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          id?: never
          ip?: unknown
          user_agent?: string | null
        }
        Relationships: []
      }
      compras: {
        Row: {
          acesso_expira_em: string | null
          apostila_id: string | null
          conteudo_id: string | null
          criado_em: string
          documento_comprador: string | null
          documento_id: string | null
          email_comprador: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_logradouro: string | null
          endereco_numero: string | null
          endereco_pais: string | null
          endereco_uf: string | null
          gateway: string | null
          id: string
          interna: boolean
          nome_comprador: string | null
          nota_fiscal_url: string | null
          observacao: string | null
          origem_push: string | null
          pago_em: string | null
          papel_produto: string | null
          reembolsado_em: string | null
          reembolso_motivo: string | null
          status: string
          tipo: string
          transacao_externa: string | null
          turma_id: string | null
          usuario_id: string | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          acesso_expira_em?: string | null
          apostila_id?: string | null
          conteudo_id?: string | null
          criado_em?: string
          documento_comprador?: string | null
          documento_id?: string | null
          email_comprador?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          endereco_pais?: string | null
          endereco_uf?: string | null
          gateway?: string | null
          id?: string
          interna?: boolean
          nome_comprador?: string | null
          nota_fiscal_url?: string | null
          observacao?: string | null
          origem_push?: string | null
          pago_em?: string | null
          papel_produto?: string | null
          reembolsado_em?: string | null
          reembolso_motivo?: string | null
          status?: string
          tipo: string
          transacao_externa?: string | null
          turma_id?: string | null
          usuario_id?: string | null
          valor: number
        }
        Update: {
          acesso_expira_em?: string | null
          apostila_id?: string | null
          conteudo_id?: string | null
          criado_em?: string
          documento_comprador?: string | null
          documento_id?: string | null
          email_comprador?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          endereco_pais?: string | null
          endereco_uf?: string | null
          gateway?: string | null
          id?: string
          interna?: boolean
          nome_comprador?: string | null
          nota_fiscal_url?: string | null
          observacao?: string | null
          origem_push?: string | null
          pago_em?: string | null
          papel_produto?: string | null
          reembolsado_em?: string | null
          reembolso_motivo?: string | null
          status?: string
          tipo?: string
          transacao_externa?: string | null
          turma_id?: string | null
          usuario_id?: string | null
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "compras_apostila_id_fkey"
            columns: ["apostila_id"]
            isOneToOne: false
            referencedRelation: "apostilas_avulsas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "compras_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "compras_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_origem_push_fkey"
            columns: ["origem_push"]
            isOneToOne: false
            referencedRelation: "avisos_admin"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_origem_push_fkey"
            columns: ["origem_push"]
            isOneToOne: false
            referencedRelation: "relatorio_pushes"
            referencedColumns: ["aviso_id"]
          },
          {
            foreignKeyName: "compras_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["turma_id"]
          },
          {
            foreignKeyName: "compras_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_turmas_estado"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      compras_loja_pendentes: {
        Row: {
          ack_em: string | null
          cancelada_em: string | null
          compra_id: string | null
          criado_em: string
          estado_loja: Json | null
          gateway: string
          id: string
          intencao_id: string | null
          motivo: string | null
          order_id: string | null
          pago_em: string
          purchase_token: string
          sku: string
          status: string
          usuario_id_loja: string | null
          valor: number
          vinculada_em: string | null
          vinculada_por: string | null
        }
        ComputedFields: never
        Insert: {
          ack_em?: string | null
          cancelada_em?: string | null
          compra_id?: string | null
          criado_em?: string
          estado_loja?: Json | null
          gateway: string
          id?: string
          intencao_id?: string | null
          motivo?: string | null
          order_id?: string | null
          pago_em: string
          purchase_token: string
          sku: string
          status?: string
          usuario_id_loja?: string | null
          valor: number
          vinculada_em?: string | null
          vinculada_por?: string | null
        }
        Update: {
          ack_em?: string | null
          cancelada_em?: string | null
          compra_id?: string | null
          criado_em?: string
          estado_loja?: Json | null
          gateway?: string
          id?: string
          intencao_id?: string | null
          motivo?: string | null
          order_id?: string | null
          pago_em?: string
          purchase_token?: string
          sku?: string
          status?: string
          usuario_id_loja?: string | null
          valor?: number
          vinculada_em?: string | null
          vinculada_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compras_loja_pendentes_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_loja_pendentes_vinculada_por_fkey"
            columns: ["vinculada_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      config: {
        Row: {
          apostilas_venda_liberada: boolean
          avisar_emblemas: boolean
          documentos_faixa_geral: string
          documentos_venda_liberada: boolean
          exclusao_prazo_aluno_dias: number
          exclusao_prazo_equipe_dias: number
          fundador_ate: string | null
          id: string
          id_produto_seteplay_anual: string | null
          id_produto_seteplay_mensal: string | null
          instagram_seguidores: number | null
          instagram_url: string | null
          linha_unica: boolean
          link_seteplay_anual: string | null
          link_seteplay_mensal: string | null
          popup_focaflix_ativo: boolean
          popup_focaflix_intervalo_horas: number
          popup_focaflix_max_fechadas: number
          popup_focaflix_por_dia: number
          preco_certificado_congresso: number | null
          preco_certificado_curso: number | null
          preco_conteudo_curso: number | null
          teste_gratis_app: boolean
          teste_gratis_navegador: boolean
        }
        ComputedFields: never
        Insert: {
          apostilas_venda_liberada?: boolean
          avisar_emblemas?: boolean
          documentos_faixa_geral?: string
          documentos_venda_liberada?: boolean
          exclusao_prazo_aluno_dias?: number
          exclusao_prazo_equipe_dias?: number
          fundador_ate?: string | null
          id?: string
          id_produto_seteplay_anual?: string | null
          id_produto_seteplay_mensal?: string | null
          instagram_seguidores?: number | null
          instagram_url?: string | null
          linha_unica?: boolean
          link_seteplay_anual?: string | null
          link_seteplay_mensal?: string | null
          popup_focaflix_ativo?: boolean
          popup_focaflix_intervalo_horas?: number
          popup_focaflix_max_fechadas?: number
          popup_focaflix_por_dia?: number
          preco_certificado_congresso?: number | null
          preco_certificado_curso?: number | null
          preco_conteudo_curso?: number | null
          teste_gratis_app?: boolean
          teste_gratis_navegador?: boolean
        }
        Update: {
          apostilas_venda_liberada?: boolean
          avisar_emblemas?: boolean
          documentos_faixa_geral?: string
          documentos_venda_liberada?: boolean
          exclusao_prazo_aluno_dias?: number
          exclusao_prazo_equipe_dias?: number
          fundador_ate?: string | null
          id?: string
          id_produto_seteplay_anual?: string | null
          id_produto_seteplay_mensal?: string | null
          instagram_seguidores?: number | null
          instagram_url?: string | null
          linha_unica?: boolean
          link_seteplay_anual?: string | null
          link_seteplay_mensal?: string | null
          popup_focaflix_ativo?: boolean
          popup_focaflix_intervalo_horas?: number
          popup_focaflix_max_fechadas?: number
          popup_focaflix_por_dia?: number
          preco_certificado_congresso?: number | null
          preco_certificado_curso?: number | null
          preco_conteudo_curso?: number | null
          teste_gratis_app?: boolean
          teste_gratis_navegador?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "config_documentos_faixa_geral_fkey"
            columns: ["documentos_faixa_geral"]
            isOneToOne: false
            referencedRelation: "documentos_faixas"
            referencedColumns: ["sku"]
          },
        ]
      }
      conquistas: {
        Row: {
          comemorado_em: string | null
          conquistado_em: string
          emblema_id: string
          origem: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          comemorado_em?: string | null
          conquistado_em?: string
          emblema_id: string
          origem?: string
          usuario_id: string
        }
        Update: {
          comemorado_em?: string | null
          conquistado_em?: string
          emblema_id?: string
          origem?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conquistas_emblema_id_fkey"
            columns: ["emblema_id"]
            isOneToOne: false
            referencedRelation: "emblemas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conquistas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      consulta_acessos: {
        Row: {
          criado_em: string
          email: string
          expira_em: string
          id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          email: string
          expira_em: string
          id?: string
          token_hash: string
        }
        Update: {
          criado_em?: string
          email?: string
          expira_em?: string
          id?: string
          token_hash?: string
        }
        Relationships: []
      }
      consulta_buscas: {
        Row: {
          criado_em: string
          desafio_ok: boolean | null
          documento_hash: string | null
          documento_mascarado: string | null
          email: string | null
          email_hash: string | null
          email_mascarado: string | null
          id: string
          ip: string | null
          motivo: string
          resultados: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          desafio_ok?: boolean | null
          documento_hash?: string | null
          documento_mascarado?: string | null
          email?: string | null
          email_hash?: string | null
          email_mascarado?: string | null
          id?: string
          ip?: string | null
          motivo?: string
          resultados?: number
        }
        Update: {
          criado_em?: string
          desafio_ok?: boolean | null
          documento_hash?: string | null
          documento_mascarado?: string | null
          email?: string | null
          email_hash?: string | null
          email_mascarado?: string | null
          id?: string
          ip?: string | null
          motivo?: string
          resultados?: number
        }
        Relationships: []
      }
      conteudos: {
        Row: {
          ativo: boolean
          atualizado_em: string | null
          atualizado_por: string | null
          capa_vertical: string | null
          capa_vertical_original: string | null
          capa_vertical_reduzida: string | null
          capa_vertical_reenvio: string | null
          carga_horaria_horas: number | null
          categoria_id: string | null
          codigo: string
          criado_em: string
          criado_por: string | null
          data_realizacao_fim: string | null
          data_realizacao_inicio: string | null
          descricao: string | null
          edicao: number | null
          em_modulos: boolean
          entrega_por_email: boolean
          id: string
          id_produto_hotmart: string | null
          id_produto_hotmart_acesso: string | null
          id_produto_hotmart_certificado: string | null
          id_produto_hotmart_combo: string | null
          id_produto_woo_apostila: string | null
          id_produto_woo_curso: string | null
          imagem: string | null
          imagem_original: string | null
          imagem_reduzida: string | null
          imagem_reenvio: string | null
          link_hotmart: string | null
          link_hotmart_acesso: string | null
          link_hotmart_certificado: string | null
          nome: string
          numero: number | null
          oculto_na_biblioteca: boolean
          oferta_hotmart: string | null
          oferta_hotmart_acesso: string | null
          oferta_hotmart_certificado: string | null
          preco: number | null
          preco_certificado: number | null
          professor_id: string | null
          tipo: string
          usar_capa_reduzida: boolean
          venda_hotmart_ativa: boolean
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          capa_vertical?: string | null
          capa_vertical_original?: string | null
          capa_vertical_reduzida?: string | null
          capa_vertical_reenvio?: string | null
          carga_horaria_horas?: number | null
          categoria_id?: string | null
          codigo: string
          criado_em?: string
          criado_por?: string | null
          data_realizacao_fim?: string | null
          data_realizacao_inicio?: string | null
          descricao?: string | null
          edicao?: number | null
          em_modulos?: boolean
          entrega_por_email?: boolean
          id?: string
          id_produto_hotmart?: string | null
          id_produto_hotmart_acesso?: string | null
          id_produto_hotmart_certificado?: string | null
          id_produto_hotmart_combo?: string | null
          id_produto_woo_apostila?: string | null
          id_produto_woo_curso?: string | null
          imagem?: string | null
          imagem_original?: string | null
          imagem_reduzida?: string | null
          imagem_reenvio?: string | null
          link_hotmart?: string | null
          link_hotmart_acesso?: string | null
          link_hotmart_certificado?: string | null
          nome: string
          numero?: number | null
          oculto_na_biblioteca?: boolean
          oferta_hotmart?: string | null
          oferta_hotmart_acesso?: string | null
          oferta_hotmart_certificado?: string | null
          preco?: number | null
          preco_certificado?: number | null
          professor_id?: string | null
          tipo: string
          usar_capa_reduzida?: boolean
          venda_hotmart_ativa?: boolean
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          capa_vertical?: string | null
          capa_vertical_original?: string | null
          capa_vertical_reduzida?: string | null
          capa_vertical_reenvio?: string | null
          carga_horaria_horas?: number | null
          categoria_id?: string | null
          codigo?: string
          criado_em?: string
          criado_por?: string | null
          data_realizacao_fim?: string | null
          data_realizacao_inicio?: string | null
          descricao?: string | null
          edicao?: number | null
          em_modulos?: boolean
          entrega_por_email?: boolean
          id?: string
          id_produto_hotmart?: string | null
          id_produto_hotmart_acesso?: string | null
          id_produto_hotmart_certificado?: string | null
          id_produto_hotmart_combo?: string | null
          id_produto_woo_apostila?: string | null
          id_produto_woo_curso?: string | null
          imagem?: string | null
          imagem_original?: string | null
          imagem_reduzida?: string | null
          imagem_reenvio?: string | null
          link_hotmart?: string | null
          link_hotmart_acesso?: string | null
          link_hotmart_certificado?: string | null
          nome?: string
          numero?: number | null
          oculto_na_biblioteca?: boolean
          oferta_hotmart?: string | null
          oferta_hotmart_acesso?: string | null
          oferta_hotmart_certificado?: string | null
          preco?: number | null
          preco_certificado?: number | null
          professor_id?: string | null
          tipo?: string
          usar_capa_reduzida?: boolean
          venda_hotmart_ativa?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "conteudos_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conteudos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conteudos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_categorias_abertas"
            referencedColumns: ["categoria_id"]
          },
          {
            foreignKeyName: "conteudos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conteudos_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "professores"
            referencedColumns: ["id"]
          },
        ]
      }
      contratos: {
        Row: {
          arquivo_assinado_path: string | null
          atualizado_em: string | null
          atualizado_por: string | null
          congresso_nome: string
          conteudo_id: string | null
          criado_em: string
          criado_por: string | null
          data_entrega: string
          data_inicio: string
          id: string
          palestra_nome: string
          palestras: string[] | null
          professor_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          arquivo_assinado_path?: string | null
          atualizado_em?: string | null
          atualizado_por?: string | null
          congresso_nome: string
          conteudo_id?: string | null
          criado_em?: string
          criado_por?: string | null
          data_entrega: string
          data_inicio: string
          id?: string
          palestra_nome: string
          palestras?: string[] | null
          professor_id: string
          valor: number
        }
        Update: {
          arquivo_assinado_path?: string | null
          atualizado_em?: string | null
          atualizado_por?: string | null
          congresso_nome?: string
          conteudo_id?: string | null
          criado_em?: string
          criado_por?: string | null
          data_entrega?: string
          data_inicio?: string
          id?: string
          palestra_nome?: string
          palestras?: string[] | null
          professor_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "contratos_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "contratos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "contratos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "professores"
            referencedColumns: ["id"]
          },
        ]
      }
      convites_app: {
        Row: {
          assinatura_id: string | null
          cortesia_liberada_em: string | null
          detalhe: string | null
          email_usado: string | null
          importado_em: string
          nome: string | null
          origem: string
          reservada_em: string | null
          telefone: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          assinatura_id?: string | null
          cortesia_liberada_em?: string | null
          detalhe?: string | null
          email_usado?: string | null
          importado_em?: string
          nome?: string | null
          origem: string
          reservada_em?: string | null
          telefone: string
          usuario_id?: string | null
        }
        Update: {
          assinatura_id?: string | null
          cortesia_liberada_em?: string | null
          detalhe?: string | null
          email_usado?: string | null
          importado_em?: string
          nome?: string | null
          origem?: string
          reservada_em?: string | null
          telefone?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "convites_app_assinatura_id_fkey"
            columns: ["assinatura_id"]
            isOneToOne: false
            referencedRelation: "assinaturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "convites_app_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      cortesias_manuais: {
        Row: {
          assinatura_id: string | null
          concedida_em: string
          concedida_por: string | null
          dias: number
          dias_antes: number | null
          email: string
          expira_em: string | null
          id: string
          motivo: string
          origem: string
          pendente_id: string | null
          plano_id: string | null
          quantidade: number | null
          resultado: string
          unidade: string | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          assinatura_id?: string | null
          concedida_em?: string
          concedida_por?: string | null
          dias: number
          dias_antes?: number | null
          email: string
          expira_em?: string | null
          id?: string
          motivo: string
          origem: string
          pendente_id?: string | null
          plano_id?: string | null
          quantidade?: number | null
          resultado: string
          unidade?: string | null
          usuario_id?: string | null
        }
        Update: {
          assinatura_id?: string | null
          concedida_em?: string
          concedida_por?: string | null
          dias?: number
          dias_antes?: number | null
          email?: string
          expira_em?: string | null
          id?: string
          motivo?: string
          origem?: string
          pendente_id?: string | null
          plano_id?: string | null
          quantidade?: number | null
          resultado?: string
          unidade?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cortesias_manuais_assinatura_id_fkey"
            columns: ["assinatura_id"]
            isOneToOne: false
            referencedRelation: "assinaturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cortesias_manuais_concedida_por_fkey"
            columns: ["concedida_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cortesias_manuais_pendente_id_fkey"
            columns: ["pendente_id"]
            isOneToOne: false
            referencedRelation: "cortesias_pendentes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cortesias_manuais_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cortesias_manuais_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      cortesias_pendentes: {
        Row: {
          aplicada_em: string | null
          assinatura_id: string | null
          criado_em: string
          dias: number
          email: string
          id: string
          origem: string
          plano_id: string | null
          resultado: string | null
          telefone: string | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          aplicada_em?: string | null
          assinatura_id?: string | null
          criado_em?: string
          dias?: number
          email: string
          id?: string
          origem: string
          plano_id?: string | null
          resultado?: string | null
          telefone?: string | null
          usuario_id?: string | null
        }
        Update: {
          aplicada_em?: string | null
          assinatura_id?: string | null
          criado_em?: string
          dias?: number
          email?: string
          id?: string
          origem?: string
          plano_id?: string | null
          resultado?: string | null
          telefone?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cortesias_pendentes_assinatura_id_fkey"
            columns: ["assinatura_id"]
            isOneToOne: false
            referencedRelation: "assinaturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cortesias_pendentes_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cortesias_pendentes_telefone_fkey"
            columns: ["telefone"]
            isOneToOne: false
            referencedRelation: "convites_app"
            referencedColumns: ["telefone"]
          },
          {
            foreignKeyName: "cortesias_pendentes_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      credenciais_push: {
        Row: {
          criado_em: string
          jwt: string
          provedor: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          jwt: string
          provedor: string
        }
        Update: {
          criado_em?: string
          jwt?: string
          provedor?: string
        }
        Relationships: []
      }
      creditos_certificado: {
        Row: {
          assinatura_id: string
          certificado_id: string | null
          criado_em: string
          detalhe: string | null
          id: string
          motivo: string
          quantidade: number
        }
        ComputedFields: never
        Insert: {
          assinatura_id: string
          certificado_id?: string | null
          criado_em?: string
          detalhe?: string | null
          id?: string
          motivo: string
          quantidade: number
        }
        Update: {
          assinatura_id?: string
          certificado_id?: string | null
          criado_em?: string
          detalhe?: string | null
          id?: string
          motivo?: string
          quantidade?: number
        }
        Relationships: [
          {
            foreignKeyName: "creditos_certificado_assinatura_id_fkey"
            columns: ["assinatura_id"]
            isOneToOne: false
            referencedRelation: "assinaturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "creditos_certificado_certificado_id_fkey"
            columns: ["certificado_id"]
            isOneToOne: false
            referencedRelation: "certificados"
            referencedColumns: ["id"]
          },
        ]
      }
      dispositivos: {
        Row: {
          ambiente: string
          ativo: boolean
          atualizado_em: string
          criado_em: string
          desativado_em: string | null
          desativado_motivo: string | null
          falhas: number
          id: string
          instalacao_id: string | null
          plataforma: string
          provedor: string
          token: string
          ultimo_sucesso_em: string | null
          user_agent: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          ambiente?: string
          ativo?: boolean
          atualizado_em?: string
          criado_em?: string
          desativado_em?: string | null
          desativado_motivo?: string | null
          falhas?: number
          id?: string
          instalacao_id?: string | null
          plataforma: string
          provedor?: string
          token: string
          ultimo_sucesso_em?: string | null
          user_agent?: string | null
          usuario_id: string
        }
        Update: {
          ambiente?: string
          ativo?: boolean
          atualizado_em?: string
          criado_em?: string
          desativado_em?: string | null
          desativado_motivo?: string | null
          falhas?: number
          id?: string
          instalacao_id?: string | null
          plataforma?: string
          provedor?: string
          token?: string
          ultimo_sucesso_em?: string | null
          user_agent?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispositivos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      dispositivos_push: {
        Row: {
          ativo: boolean
          auth: string | null
          criado_em: string
          desativado_em: string | null
          desativado_motivo: string | null
          endpoint: string
          falhas: number
          id: string
          origem: string
          p256dh: string | null
          plataforma: string
          ultimo_sucesso_em: string | null
          user_agent: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          auth?: string | null
          criado_em?: string
          desativado_em?: string | null
          desativado_motivo?: string | null
          endpoint: string
          falhas?: number
          id?: string
          origem?: string
          p256dh?: string | null
          plataforma: string
          ultimo_sucesso_em?: string | null
          user_agent?: string | null
          usuario_id: string
        }
        Update: {
          ativo?: boolean
          auth?: string | null
          criado_em?: string
          desativado_em?: string | null
          desativado_motivo?: string | null
          endpoint?: string
          falhas?: number
          id?: string
          origem?: string
          p256dh?: string | null
          plataforma?: string
          ultimo_sucesso_em?: string | null
          user_agent?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispositivos_push_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      documentos: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          capa: string | null
          capa_original: string | null
          capa_reduzida: string | null
          capa_reenvio: string | null
          categoria_id: string | null
          criado_em: string
          criado_por: string | null
          descricao: string | null
          faixa_sku: string | null
          id: string
          id_produto_woo: string | null
          link_woo: string | null
          situacao: string
          titulo: string
          usar_capa_reduzida: boolean
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          capa?: string | null
          capa_original?: string | null
          capa_reduzida?: string | null
          capa_reenvio?: string | null
          categoria_id?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          faixa_sku?: string | null
          id?: string
          id_produto_woo?: string | null
          link_woo?: string | null
          situacao?: string
          titulo: string
          usar_capa_reduzida?: boolean
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          capa?: string | null
          capa_original?: string | null
          capa_reduzida?: string | null
          capa_reenvio?: string | null
          categoria_id?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          faixa_sku?: string | null
          id?: string
          id_produto_woo?: string | null
          link_woo?: string | null
          situacao?: string
          titulo?: string
          usar_capa_reduzida?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "documentos_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_categorias_abertas"
            referencedColumns: ["categoria_id"]
          },
          {
            foreignKeyName: "documentos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_faixa_sku_fkey"
            columns: ["faixa_sku"]
            isOneToOne: false
            referencedRelation: "documentos_faixas"
            referencedColumns: ["sku"]
          },
        ]
      }
      documentos_faixas: {
        Row: {
          ativa: boolean
          criado_em: string
          preco: number
          sku: string
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          criado_em?: string
          preco: number
          sku: string
        }
        Update: {
          ativa?: boolean
          criado_em?: string
          preco?: number
          sku?: string
        }
        Relationships: []
      }
      documentos_itens: {
        Row: {
          arquivo_enviado_em: string | null
          arquivo_path: string | null
          arquivo_tamanho: number | null
          atualizado_em: string | null
          atualizado_por: string | null
          criado_em: string
          criado_por: string | null
          documento_id: string
          id: string
          link_url: string | null
          ordem: number
          tema_id: string
          tipo: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          arquivo_enviado_em?: string | null
          arquivo_path?: string | null
          arquivo_tamanho?: number | null
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_em?: string
          criado_por?: string | null
          documento_id: string
          id?: string
          link_url?: string | null
          ordem?: number
          tema_id: string
          tipo: string
          titulo: string
        }
        Update: {
          arquivo_enviado_em?: string | null
          arquivo_path?: string | null
          arquivo_tamanho?: number | null
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_em?: string
          criado_por?: string | null
          documento_id?: string
          id?: string
          link_url?: string | null
          ordem?: number
          tema_id?: string
          tipo?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "documentos_itens_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_itens_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_itens_tema_id_documento_id_fkey"
            columns: ["tema_id", "documento_id"]
            isOneToOne: false
            referencedRelation: "documentos_temas"
            referencedColumns: ["id", "documento_id"]
          },
        ]
      }
      documentos_leituras: {
        Row: {
          acao: string
          criado_em: string
          documento_id: string
          id: number
          item_id: string | null
          motivo: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          criado_em?: string
          documento_id: string
          id?: never
          item_id?: string | null
          motivo: string
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          criado_em?: string
          documento_id?: string
          id?: never
          item_id?: string | null
          motivo?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documentos_leituras_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_leituras_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "documentos_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_leituras_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      documentos_precos_log: {
        Row: {
          acao: string
          afetados: number
          de: string | null
          detalhe: Json | null
          feito_em: string
          feito_por: string | null
          id: number
          para: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          afetados?: number
          de?: string | null
          detalhe?: Json | null
          feito_em?: string
          feito_por?: string | null
          id?: never
          para?: string | null
        }
        Update: {
          acao?: string
          afetados?: number
          de?: string | null
          detalhe?: Json | null
          feito_em?: string
          feito_por?: string | null
          id?: never
          para?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documentos_precos_log_feito_por_fkey"
            columns: ["feito_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      documentos_temas: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          criado_em: string
          criado_por: string | null
          descricao: string | null
          documento_id: string
          id: string
          ordem: number
          titulo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          documento_id: string
          id?: string
          ordem?: number
          titulo: string
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          documento_id?: string
          id?: string
          ordem?: number
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "documentos_temas_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_temas_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_temas_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos"
            referencedColumns: ["id"]
          },
        ]
      }
      emblemas: {
        Row: {
          area_nome: string | null
          arquivo: string
          ativo: boolean
          como_ganhar: string
          id: string
          nome: string
          ordem: number
          tipo: string
        }
        ComputedFields: never
        Insert: {
          area_nome?: string | null
          arquivo: string
          ativo?: boolean
          como_ganhar: string
          id: string
          nome: string
          ordem?: number
          tipo: string
        }
        Update: {
          area_nome?: string | null
          arquivo?: string
          ativo?: boolean
          como_ganhar?: string
          id?: string
          nome?: string
          ordem?: number
          tipo?: string
        }
        Relationships: []
      }
      emblemas_retroativo: {
        Row: {
          feito_em: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          feito_em?: string
          usuario_id: string
        }
        Update: {
          feito_em?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "emblemas_retroativo_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: true
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      entrega_push_vez: {
        Row: {
          ate: string | null
          dono: string | null
          iniciada_em: string | null
          linha_unica: boolean
          ultima_ok_em: string | null
          ultimo_envio_em: string | null
          ultimo_erro: string | null
          ultimo_erro_em: string | null
        }
        ComputedFields: never
        Insert: {
          ate?: string | null
          dono?: string | null
          iniciada_em?: string | null
          linha_unica?: boolean
          ultima_ok_em?: string | null
          ultimo_envio_em?: string | null
          ultimo_erro?: string | null
          ultimo_erro_em?: string | null
        }
        Update: {
          ate?: string | null
          dono?: string | null
          iniciada_em?: string | null
          linha_unica?: boolean
          ultima_ok_em?: string | null
          ultimo_envio_em?: string | null
          ultimo_erro?: string | null
          ultimo_erro_em?: string | null
        }
        Relationships: []
      }
      eventos: {
        Row: {
          criado_em: string
          id: number
          referencia: string | null
          tipo: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: never
          referencia?: string | null
          tipo: string
          usuario_id: string
        }
        Update: {
          criado_em?: string
          id?: never
          referencia?: string | null
          tipo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      exclusoes_agendadas: {
        Row: {
          aguardando_apple_desde: string | null
          apagar_em: string
          apagar_sem_email: boolean
          encerrada_em: string | null
          encerrada_por: string | null
          era_equipe: boolean
          executada_em: string | null
          id: string
          iniciada_em: string
          iniciada_por: string | null
          motivo: string | null
          pausada_motivo: string | null
          prazo_dias: number
          reservada_ate: string | null
          resultado: Json | null
          sem_volta_desde: string | null
          status: string
          tentativas: number
          tipo: string
          ultimo_erro: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          aguardando_apple_desde?: string | null
          apagar_em: string
          apagar_sem_email?: boolean
          encerrada_em?: string | null
          encerrada_por?: string | null
          era_equipe?: boolean
          executada_em?: string | null
          id?: string
          iniciada_em?: string
          iniciada_por?: string | null
          motivo?: string | null
          pausada_motivo?: string | null
          prazo_dias: number
          reservada_ate?: string | null
          resultado?: Json | null
          sem_volta_desde?: string | null
          status?: string
          tentativas?: number
          tipo: string
          ultimo_erro?: string | null
          usuario_id: string
        }
        Update: {
          aguardando_apple_desde?: string | null
          apagar_em?: string
          apagar_sem_email?: boolean
          encerrada_em?: string | null
          encerrada_por?: string | null
          era_equipe?: boolean
          executada_em?: string | null
          id?: string
          iniciada_em?: string
          iniciada_por?: string | null
          motivo?: string | null
          pausada_motivo?: string | null
          prazo_dias?: number
          reservada_ate?: string | null
          resultado?: Json | null
          sem_volta_desde?: string | null
          status?: string
          tentativas?: number
          tipo?: string
          ultimo_erro?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exclusoes_agendadas_encerrada_por_fkey"
            columns: ["encerrada_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exclusoes_agendadas_iniciada_por_fkey"
            columns: ["iniciada_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      exclusoes_assinaturas: {
        Row: {
          assinatura_id: string | null
          criado_em: string
          detalhe: string | null
          devolucao: string | null
          devolvida_em: string | null
          exclusao_id: string
          expira_em_antes_loja: string | null
          expira_em_inicial: string | null
          gateway: string
          id: string
          renovava: boolean
          reservada_ate: string | null
          status: string
          status_inicial: string
          tentativas: number
        }
        ComputedFields: never
        Insert: {
          assinatura_id?: string | null
          criado_em?: string
          detalhe?: string | null
          devolucao?: string | null
          devolvida_em?: string | null
          exclusao_id: string
          expira_em_antes_loja?: string | null
          expira_em_inicial?: string | null
          gateway: string
          id?: string
          renovava: boolean
          reservada_ate?: string | null
          status?: string
          status_inicial: string
          tentativas?: number
        }
        Update: {
          assinatura_id?: string | null
          criado_em?: string
          detalhe?: string | null
          devolucao?: string | null
          devolvida_em?: string | null
          exclusao_id?: string
          expira_em_antes_loja?: string | null
          expira_em_inicial?: string | null
          gateway?: string
          id?: string
          renovava?: boolean
          reservada_ate?: string | null
          status?: string
          status_inicial?: string
          tentativas?: number
        }
        Relationships: [
          {
            foreignKeyName: "exclusoes_assinaturas_assinatura_id_fkey"
            columns: ["assinatura_id"]
            isOneToOne: false
            referencedRelation: "assinaturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exclusoes_assinaturas_exclusao_id_fkey"
            columns: ["exclusao_id"]
            isOneToOne: false
            referencedRelation: "exclusoes_agendadas"
            referencedColumns: ["id"]
          },
        ]
      }
      exclusoes_conta: {
        Row: {
          email_hmac: string | null
          excluido_em: string
          id: string
        }
        ComputedFields: never
        Insert: {
          email_hmac?: string | null
          excluido_em?: string
          id?: string
        }
        Update: {
          email_hmac?: string | null
          excluido_em?: string
          id?: string
        }
        Relationships: []
      }
      exclusoes_emails: {
        Row: {
          assunto: string | null
          criado_em: string
          dados: NonNullable<Json>
          enviado_em: string | null
          erro: string | null
          exclusao_id: string
          id: string
          lembrete_de: string | null
          reservado_ate: string | null
          status: string
          tentativas: number
          tipo: string
        }
        ComputedFields: never
        Insert: {
          assunto?: string | null
          criado_em?: string
          dados?: NonNullable<Json>
          enviado_em?: string | null
          erro?: string | null
          exclusao_id: string
          id?: string
          lembrete_de?: string | null
          reservado_ate?: string | null
          status?: string
          tentativas?: number
          tipo: string
        }
        Update: {
          assunto?: string | null
          criado_em?: string
          dados?: NonNullable<Json>
          enviado_em?: string | null
          erro?: string | null
          exclusao_id?: string
          id?: string
          lembrete_de?: string | null
          reservado_ate?: string | null
          status?: string
          tentativas?: number
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "exclusoes_emails_exclusao_id_fkey"
            columns: ["exclusao_id"]
            isOneToOne: false
            referencedRelation: "exclusoes_agendadas"
            referencedColumns: ["id"]
          },
        ]
      }
      exclusoes_prazos_log: {
        Row: {
          afetadas: number
          aplicou_agendadas: boolean
          feito_em: string
          feito_por: string | null
          id: string
          tipo: string
          valor_antigo: number | null
          valor_novo: number
        }
        ComputedFields: never
        Insert: {
          afetadas?: number
          aplicou_agendadas: boolean
          feito_em?: string
          feito_por?: string | null
          id?: string
          tipo: string
          valor_antigo?: number | null
          valor_novo: number
        }
        Update: {
          afetadas?: number
          aplicou_agendadas?: boolean
          feito_em?: string
          feito_por?: string | null
          id?: string
          tipo?: string
          valor_antigo?: number | null
          valor_novo?: number
        }
        Relationships: [
          {
            foreignKeyName: "exclusoes_prazos_log_feito_por_fkey"
            columns: ["feito_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      instalacoes_origem: {
        Row: {
          campanha: string | null
          dia: string
          id: string
          importado_em: string
          instalacoes: number
          loja: string
          origem: string
          visitantes: number | null
        }
        ComputedFields: never
        Insert: {
          campanha?: string | null
          dia: string
          id?: string
          importado_em?: string
          instalacoes?: number
          loja: string
          origem: string
          visitantes?: number | null
        }
        Update: {
          campanha?: string | null
          dia?: string
          id?: string
          importado_em?: string
          instalacoes?: number
          loja?: string
          origem?: string
          visitantes?: number | null
        }
        Relationships: []
      }
      intencoes_compra: {
        Row: {
          apostila_id: string | null
          certificado_a_parte: boolean
          compra_id: string | null
          conteudo_id: string | null
          criado_em: string
          documento_id: string | null
          expira_em: string
          id: string
          sku: string
          turma_id: string | null
          usada_em: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          apostila_id?: string | null
          certificado_a_parte?: boolean
          compra_id?: string | null
          conteudo_id?: string | null
          criado_em?: string
          documento_id?: string | null
          expira_em?: string
          id: string
          sku: string
          turma_id?: string | null
          usada_em?: string | null
          usuario_id: string
        }
        Update: {
          apostila_id?: string | null
          certificado_a_parte?: boolean
          compra_id?: string | null
          conteudo_id?: string | null
          criado_em?: string
          documento_id?: string | null
          expira_em?: string
          id?: string
          sku?: string
          turma_id?: string | null
          usada_em?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intencoes_compra_apostila_id_fkey"
            columns: ["apostila_id"]
            isOneToOne: false
            referencedRelation: "apostilas_avulsas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intencoes_compra_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intencoes_compra_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intencoes_compra_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intencoes_compra_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "intencoes_compra_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "intencoes_compra_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intencoes_compra_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intencoes_compra_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["turma_id"]
          },
          {
            foreignKeyName: "intencoes_compra_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_turmas_estado"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intencoes_compra_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      itens: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          conteudo_id: string
          criado_por: string | null
          id: string
          libera_no_dia: number | null
          link: string | null
          modulo_id: string | null
          nome: string
          ordem: number
          tipo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          conteudo_id: string
          criado_por?: string | null
          id?: string
          libera_no_dia?: number | null
          link?: string | null
          modulo_id?: string | null
          nome: string
          ordem: number
          tipo: string
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          conteudo_id?: string
          criado_por?: string | null
          id?: string
          libera_no_dia?: number | null
          link?: string | null
          modulo_id?: string | null
          nome?: string
          ordem?: number
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "itens_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "itens_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "itens_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "itens_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "itens_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "itens_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "itens_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "modulos"
            referencedColumns: ["id"]
          },
        ]
      }
      lancamentos: {
        Row: {
          commit: string | null
          criado_em: string
          criado_por: string | null
          descricao: string | null
          id: string
          origem: string
          plataforma: string
          publicado_em: string
          referencia_externa: string | null
          titulo: string
        }
        ComputedFields: never
        Insert: {
          commit?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          id?: string
          origem?: string
          plataforma: string
          publicado_em?: string
          referencia_externa?: string | null
          titulo: string
        }
        Update: {
          commit?: string | null
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          id?: string
          origem?: string
          plataforma?: string
          publicado_em?: string
          referencia_externa?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "lancamentos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      legado_certificados: {
        Row: {
          adotado_em: string | null
          adotado_por: string | null
          certificate_custom: Json | null
          cpf: string | null
          email: string
          id: string
          importado_em: string
          modelo_legado_id: string
          nome: string | null
        }
        ComputedFields: never
        Insert: {
          adotado_em?: string | null
          adotado_por?: string | null
          certificate_custom?: Json | null
          cpf?: string | null
          email: string
          id?: string
          importado_em?: string
          modelo_legado_id: string
          nome?: string | null
        }
        Update: {
          adotado_em?: string | null
          adotado_por?: string | null
          certificate_custom?: Json | null
          cpf?: string | null
          email?: string
          id?: string
          importado_em?: string
          modelo_legado_id?: string
          nome?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "legado_certificados_adotado_por_fkey"
            columns: ["adotado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legado_certificados_modelo_legado_id_fkey"
            columns: ["modelo_legado_id"]
            isOneToOne: false
            referencedRelation: "legado_modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      legado_cpf_email: {
        Row: {
          cpf: string
          email: string
          importado_em: string
          origem: string
        }
        ComputedFields: never
        Insert: {
          cpf: string
          email: string
          importado_em?: string
          origem: string
        }
        Update: {
          cpf?: string
          email?: string
          importado_em?: string
          origem?: string
        }
        Relationships: []
      }
      legado_modelos: {
        Row: {
          arte_frente_url: string | null
          arte_verso_url: string | null
          conteudo_id: string | null
          curso_nome: string | null
          dados: Json | null
          ebook_url: string | null
          id: string
          importado_em: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          arte_frente_url?: string | null
          arte_verso_url?: string | null
          conteudo_id?: string | null
          curso_nome?: string | null
          dados?: Json | null
          ebook_url?: string | null
          id: string
          importado_em?: string
          nome: string
        }
        Update: {
          arte_frente_url?: string | null
          arte_verso_url?: string | null
          conteudo_id?: string | null
          curso_nome?: string | null
          dados?: Json | null
          ebook_url?: string | null
          id?: string
          importado_em?: string
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "legado_modelos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legado_modelos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legado_modelos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "legado_modelos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
        ]
      }
      legado_notas: {
        Row: {
          cpf: string | null
          curso_nome: string | null
          data: string | null
          email: string
          id: string
          importado_em: string
          nf_link_danfe: string | null
          nf_numero: string | null
          nf_status: string | null
          nf_verificado_em: string | null
          numero_externo: string | null
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          cpf?: string | null
          curso_nome?: string | null
          data?: string | null
          email: string
          id: string
          importado_em?: string
          nf_link_danfe?: string | null
          nf_numero?: string | null
          nf_status?: string | null
          nf_verificado_em?: string | null
          numero_externo?: string | null
          valor?: number | null
        }
        Update: {
          cpf?: string | null
          curso_nome?: string | null
          data?: string | null
          email?: string
          id?: string
          importado_em?: string
          nf_link_danfe?: string | null
          nf_numero?: string | null
          nf_status?: string | null
          nf_verificado_em?: string | null
          numero_externo?: string | null
          valor?: number | null
        }
        Relationships: []
      }
      liberacoes_manuais: {
        Row: {
          compra_id: string | null
          conteudo_id: string
          email: string
          id: string
          liberada_em: string
          liberada_por: string | null
          motivo: string
          tipo: string
          transacao_externa: string
          turma_id: string | null
          usuario_id: string | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          compra_id?: string | null
          conteudo_id: string
          email: string
          id?: string
          liberada_em?: string
          liberada_por?: string | null
          motivo: string
          tipo: string
          transacao_externa: string
          turma_id?: string | null
          usuario_id?: string | null
          valor?: number
        }
        Update: {
          compra_id?: string | null
          conteudo_id?: string
          email?: string
          id?: string
          liberada_em?: string
          liberada_por?: string | null
          motivo?: string
          tipo?: string
          transacao_externa?: string
          turma_id?: string | null
          usuario_id?: string | null
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "liberacoes_manuais_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_liberada_por_fkey"
            columns: ["liberada_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["turma_id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "view_turmas_estado"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liberacoes_manuais_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      materiais: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          conteudo_id: string
          criado_por: string | null
          id: string
          libera_no_dia: number | null
          link: string | null
          nome: string
          ordem: number | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          conteudo_id: string
          criado_por?: string | null
          id?: string
          libera_no_dia?: number | null
          link?: string | null
          nome: string
          ordem?: number | null
          tipo: string
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          conteudo_id?: string
          criado_por?: string | null
          id?: string
          libera_no_dia?: number | null
          link?: string | null
          nome?: string
          ordem?: number | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "materiais_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materiais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materiais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materiais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "materiais_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "materiais_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      mensagens_contato: {
        Row: {
          anexo_path: string | null
          cpf: string | null
          criado_em: string
          curso_id: string | null
          curso_texto: string | null
          email: string
          email_enviado_em: string | null
          id: string
          ip: unknown
          mensagem: string
          motivo: string
          nome: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          anexo_path?: string | null
          cpf?: string | null
          criado_em?: string
          curso_id?: string | null
          curso_texto?: string | null
          email: string
          email_enviado_em?: string | null
          id?: string
          ip?: unknown
          mensagem: string
          motivo: string
          nome: string
          usuario_id?: string | null
        }
        Update: {
          anexo_path?: string | null
          cpf?: string | null
          criado_em?: string
          curso_id?: string | null
          curso_texto?: string | null
          email?: string
          email_enviado_em?: string | null
          id?: string
          ip?: unknown
          mensagem?: string
          motivo?: string
          nome?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mensagens_contato_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensagens_contato_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensagens_contato_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "mensagens_contato_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "mensagens_contato_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      meta_eventos: {
        Row: {
          criado_em: string
          email_hash: string | null
          enviado_em: string | null
          erro: string | null
          event_id: string
          event_time: string
          evento: string
          external_id: string | null
          fbc: string | null
          fbp: string | null
          id: number
          ip: unknown
          moeda: string | null
          resposta: Json | null
          status: string
          tentativas: number
          user_agent: string | null
          usuario_id: string | null
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          email_hash?: string | null
          enviado_em?: string | null
          erro?: string | null
          event_id: string
          event_time?: string
          evento: string
          external_id?: string | null
          fbc?: string | null
          fbp?: string | null
          id?: never
          ip?: unknown
          moeda?: string | null
          resposta?: Json | null
          status?: string
          tentativas?: number
          user_agent?: string | null
          usuario_id?: string | null
          valor?: number | null
        }
        Update: {
          criado_em?: string
          email_hash?: string | null
          enviado_em?: string | null
          erro?: string | null
          event_id?: string
          event_time?: string
          evento?: string
          external_id?: string | null
          fbc?: string | null
          fbp?: string | null
          id?: never
          ip?: unknown
          moeda?: string | null
          resposta?: Json | null
          status?: string
          tentativas?: number
          user_agent?: string | null
          usuario_id?: string | null
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "meta_eventos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      modelos_certificado: {
        Row: {
          atualizado_em: string
          atualizado_por: string | null
          carimbos: NonNullable<Json>
          conteudo_id: string
          criado_por: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          atualizado_por?: string | null
          carimbos?: NonNullable<Json>
          conteudo_id: string
          criado_por?: string | null
        }
        Update: {
          atualizado_em?: string
          atualizado_por?: string | null
          carimbos?: NonNullable<Json>
          conteudo_id?: string
          criado_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "modelos_certificado_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modelos_certificado_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modelos_certificado_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modelos_certificado_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "modelos_certificado_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: true
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "modelos_certificado_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      modelos_certificado_apostila: {
        Row: {
          apostila_id: string
          atualizado_em: string
          atualizado_por: string | null
          carimbos: NonNullable<Json>
          criado_por: string | null
        }
        ComputedFields: never
        Insert: {
          apostila_id: string
          atualizado_em?: string
          atualizado_por?: string | null
          carimbos?: NonNullable<Json>
          criado_por?: string | null
        }
        Update: {
          apostila_id?: string
          atualizado_em?: string
          atualizado_por?: string | null
          carimbos?: NonNullable<Json>
          criado_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "modelos_certificado_apostila_apostila_id_fkey"
            columns: ["apostila_id"]
            isOneToOne: true
            referencedRelation: "apostilas_avulsas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modelos_certificado_apostila_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modelos_certificado_apostila_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      modelos_especiais: {
        Row: {
          atualizado_em: string
          atualizado_por: string | null
          carimbos: NonNullable<Json>
          chave: string
          criado_por: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          atualizado_por?: string | null
          carimbos?: NonNullable<Json>
          chave: string
          criado_por?: string | null
        }
        Update: {
          atualizado_em?: string
          atualizado_por?: string | null
          carimbos?: NonNullable<Json>
          chave?: string
          criado_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "modelos_especiais_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modelos_especiais_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      modelos_professor: {
        Row: {
          ativo: boolean
          chave: string
          criado_em: string
          criado_por: string | null
          id: string
          nome: string
          ordem: number
          padrao: boolean
          papel: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          chave: string
          criado_em?: string
          criado_por?: string | null
          id?: string
          nome: string
          ordem?: number
          padrao?: boolean
          papel: string
        }
        Update: {
          ativo?: boolean
          chave?: string
          criado_em?: string
          criado_por?: string | null
          id?: string
          nome?: string
          ordem?: number
          padrao?: boolean
          papel?: string
        }
        Relationships: [
          {
            foreignKeyName: "modelos_professor_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      modulos: {
        Row: {
          conteudo_id: string
          criado_em: string
          id: string
          nome: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          conteudo_id: string
          criado_em?: string
          id?: string
          nome: string
          ordem: number
        }
        Update: {
          conteudo_id?: string
          criado_em?: string
          id?: string
          nome?: string
          ordem?: number
        }
        Relationships: [
          {
            foreignKeyName: "modulos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modulos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modulos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "modulos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
        ]
      }
      notas_fiscais: {
        Row: {
          atualizado_em: string
          autorizada_em: string | null
          cancelada_em: string | null
          chave_acesso: string | null
          compra_id: string
          criado_em: string
          erro: string | null
          estorno_detalhe: string | null
          estorno_em: string | null
          estorno_motivo: string | null
          estorno_status: string | null
          id: string
          link_danfe: string | null
          link_xml: string | null
          nfe_id: string | null
          numero: string | null
          sieg_enviado_em: string | null
          status: string
          tentativas: number
          tipo_nota: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          autorizada_em?: string | null
          cancelada_em?: string | null
          chave_acesso?: string | null
          compra_id: string
          criado_em?: string
          erro?: string | null
          estorno_detalhe?: string | null
          estorno_em?: string | null
          estorno_motivo?: string | null
          estorno_status?: string | null
          id?: string
          link_danfe?: string | null
          link_xml?: string | null
          nfe_id?: string | null
          numero?: string | null
          sieg_enviado_em?: string | null
          status?: string
          tentativas?: number
          tipo_nota: string
        }
        Update: {
          atualizado_em?: string
          autorizada_em?: string | null
          cancelada_em?: string | null
          chave_acesso?: string | null
          compra_id?: string
          criado_em?: string
          erro?: string | null
          estorno_detalhe?: string | null
          estorno_em?: string | null
          estorno_motivo?: string | null
          estorno_status?: string | null
          id?: string
          link_danfe?: string | null
          link_xml?: string | null
          nfe_id?: string | null
          numero?: string | null
          sieg_enviado_em?: string | null
          status?: string
          tentativas?: number
          tipo_nota?: string
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: true
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
        ]
      }
      notificacoes: {
        Row: {
          chave: string | null
          corpo: string
          criado_em: string
          dados: NonNullable<Json>
          id: string
          lida_em: string | null
          link: string | null
          push_enviado_em: string | null
          push_erro: string | null
          push_prioridade: number | null
          push_proxima_tentativa_em: string | null
          push_reservado_em: string | null
          push_reservado_por: string | null
          push_status: string
          push_tentativas: number
          push_valido_ate: string | null
          tipo: string
          titulo: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          chave?: string | null
          corpo: string
          criado_em?: string
          dados?: NonNullable<Json>
          id?: string
          lida_em?: string | null
          link?: string | null
          push_enviado_em?: string | null
          push_erro?: string | null
          push_prioridade?: number | null
          push_proxima_tentativa_em?: string | null
          push_reservado_em?: string | null
          push_reservado_por?: string | null
          push_status?: string
          push_tentativas?: number
          push_valido_ate?: string | null
          tipo: string
          titulo: string
          usuario_id: string
        }
        Update: {
          chave?: string | null
          corpo?: string
          criado_em?: string
          dados?: NonNullable<Json>
          id?: string
          lida_em?: string | null
          link?: string | null
          push_enviado_em?: string | null
          push_erro?: string | null
          push_prioridade?: number | null
          push_proxima_tentativa_em?: string | null
          push_reservado_em?: string | null
          push_reservado_por?: string | null
          push_status?: string
          push_tentativas?: number
          push_valido_ate?: string | null
          tipo?: string
          titulo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notificacoes_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      plano_plataformas: {
        Row: {
          criado_em: string
          id: string
          id_produto_externo: string
          link_checkout: string | null
          modalidade: string
          plano_id: string
          plataforma: string
          preco_loja: number | null
          teste_dias: number | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: string
          id_produto_externo: string
          link_checkout?: string | null
          modalidade?: string
          plano_id: string
          plataforma: string
          preco_loja?: number | null
          teste_dias?: number | null
        }
        Update: {
          criado_em?: string
          id?: string
          id_produto_externo?: string
          link_checkout?: string | null
          modalidade?: string
          plano_id?: string
          plataforma?: string
          preco_loja?: number | null
          teste_dias?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "plano_plataformas_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
        ]
      }
      planos: {
        Row: {
          ativo: boolean
          certificado_incluso: boolean
          creditos_por_periodo: number | null
          criado_em: string
          id: string
          inclui_apostilas: boolean
          inclui_congresso: boolean
          inclui_documentos: boolean
          nome: string
          preco: number | null
          tipo_periodo: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          certificado_incluso?: boolean
          creditos_por_periodo?: number | null
          criado_em?: string
          id?: string
          inclui_apostilas?: boolean
          inclui_congresso?: boolean
          inclui_documentos?: boolean
          nome: string
          preco?: number | null
          tipo_periodo: string
        }
        Update: {
          ativo?: boolean
          certificado_incluso?: boolean
          creditos_por_periodo?: number | null
          criado_em?: string
          id?: string
          inclui_apostilas?: boolean
          inclui_congresso?: boolean
          inclui_documentos?: boolean
          nome?: string
          preco?: number | null
          tipo_periodo?: string
        }
        Relationships: []
      }
      play_notificacoes: {
        Row: {
          message_id: string
          payload: NonNullable<Json>
          processado_em: string | null
          produto: string | null
          purchase_token: string | null
          recebido_em: string
          resultado: string | null
          tipo: number | null
        }
        ComputedFields: never
        Insert: {
          message_id: string
          payload: NonNullable<Json>
          processado_em?: string | null
          produto?: string | null
          purchase_token?: string | null
          recebido_em?: string
          resultado?: string | null
          tipo?: number | null
        }
        Update: {
          message_id?: string
          payload?: NonNullable<Json>
          processado_em?: string | null
          produto?: string | null
          purchase_token?: string | null
          recebido_em?: string
          resultado?: string | null
          tipo?: number | null
        }
        Relationships: []
      }
      preferencias_notificacoes: {
        Row: {
          atualizado_em: string
          ligada: boolean
          tipo: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          ligada: boolean
          tipo: string
          usuario_id: string
        }
        Update: {
          atualizado_em?: string
          ligada?: boolean
          tipo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "preferencias_notificacoes_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      professores: {
        Row: {
          ativo: boolean
          atualizado_em: string | null
          atualizado_por: string | null
          criado_por: string | null
          foto: string | null
          id: string
          nome: string
          producoes: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_por?: string | null
          foto?: string | null
          id?: string
          nome: string
          producoes?: string | null
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_por?: string | null
          foto?: string | null
          id?: string
          nome?: string
          producoes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "professores_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professores_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      professores_contrato: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          cpf: string | null
          criado_por: string | null
          email: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_logradouro: string | null
          endereco_numero: string | null
          endereco_uf: string | null
          nacionalidade: string | null
          pix: string | null
          professor_id: string
          rg: string | null
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          cpf?: string | null
          criado_por?: string | null
          email?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          endereco_uf?: string | null
          nacionalidade?: string | null
          pix?: string | null
          professor_id: string
          rg?: string | null
          telefone?: string | null
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          cpf?: string | null
          criado_por?: string | null
          email?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          endereco_uf?: string | null
          nacionalidade?: string | null
          pix?: string | null
          professor_id?: string
          rg?: string | null
          telefone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "professores_contrato_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professores_contrato_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professores_contrato_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: true
            referencedRelation: "professores"
            referencedColumns: ["id"]
          },
        ]
      }
      professores_privado: {
        Row: {
          contratos: string[] | null
          curriculo: string | null
          professor_id: string
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          contratos?: string[] | null
          curriculo?: string | null
          professor_id: string
          telefone?: string | null
        }
        Update: {
          contratos?: string[] | null
          curriculo?: string | null
          professor_id?: string
          telefone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "professores_privado_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: true
            referencedRelation: "professores"
            referencedColumns: ["id"]
          },
        ]
      }
      progresso: {
        Row: {
          atualizado_em: string
          concluida: boolean
          id: string
          item_id: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          concluida?: boolean
          id?: string
          item_id: string
          usuario_id: string
        }
        Update: {
          atualizado_em?: string
          concluida?: boolean
          id?: string
          item_id?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "progresso_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progresso_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      reembolsos_admin: {
        Row: {
          acao: string
          compra_id: string
          criado_em: string
          erro: string | null
          feito_por: string | null
          feito_por_nome: string | null
          gateway: string
          id: number
          motivo: string
          resultado: string
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          compra_id: string
          criado_em?: string
          erro?: string | null
          feito_por?: string | null
          feito_por_nome?: string | null
          gateway: string
          id?: never
          motivo: string
          resultado: string
          valor?: number | null
        }
        Update: {
          acao?: string
          compra_id?: string
          criado_em?: string
          erro?: string | null
          feito_por?: string | null
          feito_por_nome?: string | null
          gateway?: string
          id?: never
          motivo?: string
          resultado?: string
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "reembolsos_admin_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reembolsos_admin_feito_por_fkey"
            columns: ["feito_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      rodadas_notificacoes: {
        Row: {
          dia: string
          duracao_ms: number | null
          erro: string | null
          geradas: number | null
          horario: string
          id: number
          iniciado_em: string
          origem: string
          terminado_em: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          dia: string
          duracao_ms?: number | null
          erro?: string | null
          geradas?: number | null
          horario: string
          id?: never
          iniciado_em?: string
          origem?: string
          terminado_em?: string | null
          tipo: string
        }
        Update: {
          dia?: string
          duracao_ms?: number | null
          erro?: string | null
          geradas?: number | null
          horario?: string
          id?: never
          iniciado_em?: string
          origem?: string
          terminado_em?: string | null
          tipo?: string
        }
        Relationships: []
      }
      turmas: {
        Row: {
          ativa: boolean
          atualizado_em: string | null
          atualizado_por: string | null
          cert_fecha_em: string | null
          cert_reabre_em: string | null
          codigo: string
          conteudo_id: string
          criado_por: string | null
          data_divulgacao_inicio: string | null
          data_encerramento: string | null
          data_semana_aula: string | null
          eh_reabertura: boolean
          id: string
          numero_turma: number
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          cert_fecha_em?: string | null
          cert_reabre_em?: string | null
          codigo: string
          conteudo_id: string
          criado_por?: string | null
          data_divulgacao_inicio?: string | null
          data_encerramento?: string | null
          data_semana_aula?: string | null
          eh_reabertura?: boolean
          id?: string
          numero_turma: number
        }
        Update: {
          ativa?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          cert_fecha_em?: string | null
          cert_reabre_em?: string | null
          codigo?: string
          conteudo_id?: string
          criado_por?: string | null
          data_divulgacao_inicio?: string | null
          data_encerramento?: string | null
          data_semana_aula?: string | null
          eh_reabertura?: boolean
          id?: string
          numero_turma?: number
        }
        Relationships: [
          {
            foreignKeyName: "turmas_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "turmas_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      unnichat_chamadas: {
        Row: {
          criado_em: string
          detalhe: string | null
          email: string | null
          id: number
          ip: string | null
          status: string
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          detalhe?: string | null
          email?: string | null
          id?: never
          ip?: string | null
          status: string
          telefone?: string | null
        }
        Update: {
          criado_em?: string
          detalhe?: string | null
          email?: string | null
          id?: never
          ip?: string | null
          status?: string
          telefone?: string | null
        }
        Relationships: []
      }
      usuario_areas: {
        Row: {
          categoria_id: string
          criado_em: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          criado_em?: string
          usuario_id: string
        }
        Update: {
          categoria_id?: string
          criado_em?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "usuario_areas_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "usuario_areas_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_categorias_abertas"
            referencedColumns: ["categoria_id"]
          },
          {
            foreignKeyName: "usuario_areas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      usuarios: {
        Row: {
          avatar_path: string | null
          categoria_interesse_id: string | null
          conta_interna: boolean
          criado_em: string
          data_nascimento: string | null
          documento_numero: string | null
          documento_tipo: string | null
          email: string
          equipe_ativa: boolean | null
          id: string
          is_admin: boolean
          nome: string | null
          nome_certificado: string | null
          notif_estreias_prazos: boolean
          onboarding_adiado_em: string | null
          onboarding_adiado_vezes: number
          onboarding_completo: boolean
          onboarding_visto_em: string | null
          origem_certa: string | null
          origem_certa_em: string | null
          origem_meta_em: string | null
          origem_meta_fbc: string | null
          origem_meta_fbp: string | null
          origem_provavel: string | null
          origem_provavel_clique: number | null
          origem_provavel_em: string | null
          papel: string | null
          perfil_completo_em: string | null
          perfil_tipo: string | null
          telefone: string | null
          tipo_perfil: string | null
          onboarding_deve_mostrar: boolean | null
        }
        ComputedFields: "onboarding_deve_mostrar"
        Insert: {
          avatar_path?: string | null
          categoria_interesse_id?: string | null
          conta_interna?: boolean
          criado_em?: string
          data_nascimento?: string | null
          documento_numero?: string | null
          documento_tipo?: string | null
          email: string
          equipe_ativa?: boolean | null
          id: string
          is_admin?: boolean
          nome?: string | null
          nome_certificado?: string | null
          notif_estreias_prazos?: boolean
          onboarding_adiado_em?: string | null
          onboarding_adiado_vezes?: number
          onboarding_completo?: boolean
          onboarding_visto_em?: string | null
          origem_certa?: string | null
          origem_certa_em?: string | null
          origem_meta_em?: string | null
          origem_meta_fbc?: string | null
          origem_meta_fbp?: string | null
          origem_provavel?: string | null
          origem_provavel_clique?: number | null
          origem_provavel_em?: string | null
          papel?: string | null
          perfil_completo_em?: string | null
          perfil_tipo?: string | null
          telefone?: string | null
          tipo_perfil?: string | null
        }
        Update: {
          avatar_path?: string | null
          categoria_interesse_id?: string | null
          conta_interna?: boolean
          criado_em?: string
          data_nascimento?: string | null
          documento_numero?: string | null
          documento_tipo?: string | null
          email?: string
          equipe_ativa?: boolean | null
          id?: string
          is_admin?: boolean
          nome?: string | null
          nome_certificado?: string | null
          notif_estreias_prazos?: boolean
          onboarding_adiado_em?: string | null
          onboarding_adiado_vezes?: number
          onboarding_completo?: boolean
          onboarding_visto_em?: string | null
          origem_certa?: string | null
          origem_certa_em?: string | null
          origem_meta_em?: string | null
          origem_meta_fbc?: string | null
          origem_meta_fbp?: string | null
          origem_provavel?: string | null
          origem_provavel_clique?: number | null
          origem_provavel_em?: string | null
          papel?: string | null
          perfil_completo_em?: string | null
          perfil_tipo?: string | null
          telefone?: string | null
          tipo_perfil?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "usuarios_categoria_interesse_id_fkey"
            columns: ["categoria_interesse_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "usuarios_categoria_interesse_id_fkey"
            columns: ["categoria_interesse_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_categorias_abertas"
            referencedColumns: ["categoria_id"]
          },
        ]
      }
      vitrine_conteudos: {
        Row: {
          atualizado_em: string | null
          atualizado_por: string | null
          conteudo_id: string
          criado_por: string | null
          ordem: number | null
          vitrine_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          conteudo_id: string
          criado_por?: string | null
          ordem?: number | null
          vitrine_id: string
        }
        Update: {
          atualizado_em?: string | null
          atualizado_por?: string | null
          conteudo_id?: string
          criado_por?: string | null
          ordem?: number | null
          vitrine_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vitrine_conteudos_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vitrine_conteudos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vitrine_conteudos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vitrine_conteudos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "vitrine_conteudos_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "vitrine_conteudos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vitrine_conteudos_vitrine_id_fkey"
            columns: ["vitrine_id"]
            isOneToOne: false
            referencedRelation: "vitrines"
            referencedColumns: ["id"]
          },
        ]
      }
      vitrines: {
        Row: {
          area_id: string | null
          ativo: boolean
          atualizado_em: string | null
          atualizado_por: string | null
          criado_em: string
          criado_por: string | null
          id: string
          nome: string
          ordem: number | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          area_id?: string | null
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_em?: string
          criado_por?: string | null
          id?: string
          nome: string
          ordem?: number | null
          tipo?: string
        }
        Update: {
          area_id?: string | null
          ativo?: boolean
          atualizado_em?: string | null
          atualizado_por?: string | null
          criado_em?: string
          criado_por?: string | null
          id?: string
          nome?: string
          ordem?: number | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "vitrines_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vitrines_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_categorias_abertas"
            referencedColumns: ["categoria_id"]
          },
          {
            foreignKeyName: "vitrines_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vitrines_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      relatorio_pushes: {
        Row: {
          abertos: number | null
          assinaturas: number | null
          aviso_id: string | null
          compras: number | null
          enviada_em: string | null
          enviados: number | null
          falhou: number | null
          na_caixa: number | null
          receita: number | null
          titulo: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      view_catalogo_aluno: {
        Row: {
          acesso_ate: string | null
          acesso_motivo: string | null
          acesso_proprio: boolean | null
          capa_vertical: string | null
          carga_horaria_horas: number | null
          carrinho_aberto: boolean | null
          carrinho_fechado: boolean | null
          categoria_id: string | null
          categoria_nome: string | null
          cert_fecha_em: string | null
          cert_reabre_em: string | null
          certificado_ate_em: string | null
          certificado_reabre_em: string | null
          codigo: string | null
          criado_em: string | null
          da_area_do_aluno: boolean | null
          data_divulgacao_inicio: string | null
          data_encerramento: string | null
          data_realizacao_fim: string | null
          data_realizacao_inicio: string | null
          data_semana_aula: string | null
          descricao: string | null
          dias_para_estreia: number | null
          dias_restantes: number | null
          eh_estreia: boolean | null
          eh_reabertura: boolean | null
          em_modulos: boolean | null
          fim_aulas_em: string | null
          hoje: string | null
          id: string | null
          imagem: string | null
          link_hotmart: string | null
          link_hotmart_certificado: string | null
          nome: string | null
          numero: number | null
          preco: number | null
          preco_certificado: number | null
          professor_id: string | null
          secao: string | null
          tipo: string | null
          total_aulas: number | null
          turma_codigo: string | null
          turma_estado: string | null
          turma_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "conteudos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conteudos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_categorias_abertas"
            referencedColumns: ["categoria_id"]
          },
          {
            foreignKeyName: "conteudos_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "professores"
            referencedColumns: ["id"]
          },
        ]
      }
      view_eventos_categorias_abertas: {
        Row: {
          aberturas: number | null
          categoria_id: string | null
          dia: string | null
          nome: string | null
          usuarios: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      view_eventos_cursos_abertos: {
        Row: {
          aberturas: number | null
          conteudo_id: string | null
          dia: string | null
          nome: string | null
          tipo: string | null
          usuarios: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      view_eventos_dau: {
        Row: {
          ativos: number | null
          dia: string | null
          eventos: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      view_eventos_wau: {
        Row: {
          ativos: number | null
          eventos: number | null
          semana: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      view_precos_conteudo: {
        Row: {
          conteudo_id: string | null
          excecao_certificado: boolean | null
          excecao_conteudo: boolean | null
          preco_certificado: number | null
          preco_conteudo: number | null
          tipo: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      view_turmas_estado: {
        Row: {
          ativa: boolean | null
          carrinho_aberto: boolean | null
          carrinho_fechado: boolean | null
          cert_fecha_em: string | null
          cert_reabre_em: string | null
          certificado_ate_em: string | null
          certificado_reabre_em: string | null
          codigo: string | null
          conteudo_id: string | null
          data_divulgacao_inicio: string | null
          data_encerramento: string | null
          data_semana_aula: string | null
          dias_para_estreia: number | null
          dias_restantes: number | null
          eh_reabertura: boolean | null
          estado: string | null
          fim_aulas_em: string | null
          hoje: string | null
          id: string | null
          numero_turma: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "conteudos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_catalogo_aluno"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_eventos_cursos_abertos"
            referencedColumns: ["conteudo_id"]
          },
          {
            foreignKeyName: "turmas_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "view_precos_conteudo"
            referencedColumns: ["conteudo_id"]
          },
        ]
      }
    }
    Functions: {
      acesso_apostila: {
        Args: { p_apostila: string; p_usuario?: string }
        Returns: Json
      }
      acesso_documento: {
        Args: { p_documento: string; p_usuario?: string }
        Returns: Json
      }
      acesso_proprio_conteudo: {
        Args: { p_conteudo: string; p_hoje: string; p_turma: string }
        Returns: {
          acesso_ate: string
          acesso_motivo: string
          acesso_proprio: boolean
        }[]
      }
      adiar_onboarding: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_agendar_exclusao: {
        Args: { p_motivo: string; p_usuario: string }
        Returns: Json
      }
      admin_alpaclass_apagar_manual: {
        Args: { p_aluno_ids: number[]; p_confirmacao: number }
        Returns: Json
      }
      admin_alpaclass_fila: {
        Args: {
          p_busca?: string
          p_estado?: string
          p_limite?: number
          p_offset?: number
        }
        Returns: Json
      }
      admin_alpaclass_importar_entregas: {
        Args: { p_pares: Json }
        Returns: Json
      }
      admin_alpaclass_limpeza: {
        Args: { p_limite?: number; p_lista?: string; p_offset?: number }
        Returns: Json
      }
      admin_alpaclass_painel: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_alpaclass_produtos: {
        Args: {
          p_busca?: string
          p_filtro?: string
          p_limite?: number
          p_offset?: number
        }
        Returns: Json
      }
      admin_alpaclass_reprocessar: { Args: { p_acesso: string }; Returns: Json }
      admin_alpaclass_retomar_fila: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_alpaclass_salvar_produtos: {
        Args: { p_itens: Json }
        Returns: Json
      }
      admin_aluno_vigencia: { Args: { p_usuario: string }; Returns: Json }
      admin_alunos: {
        Args: {
          p_area?: string
          p_busca?: string
          p_limite?: number
          p_offset?: number
          p_perfil?: string
          p_tipo?: string
        }
        Returns: {
          areas_nomes: string[]
          categoria_id: string
          categoria_nome: string
          criado_em: string
          email: string
          id: string
          nome: string
          onboarding_adiado_em: string
          onboarding_adiado_vezes: number
          onboarding_completo: boolean
          onboarding_visto_em: string
          perfil_completo_em: string
          perfil_tipo: string
          telefone: string
        }[]
      }
      admin_alunos_contagem: {
        Args: {
          p_area?: string
          p_busca?: string
          p_perfil?: string
          p_tipo?: string
        }
        Returns: {
          filtrados: number
          perfil_completo: number
          total: number
        }[]
      }
      admin_avisos_lista: {
        Args: { p_limite?: number; p_offset?: number }
        Returns: Json
      }
      admin_buscar_certificados: {
        Args: {
          p_apostila?: string
          p_conteudo?: string
          p_limite?: number
          p_offset?: number
          p_termo?: string
        }
        Returns: Json
      }
      admin_cancelar_exclusao: { Args: { p_exclusao: string }; Returns: Json }
      admin_certificado_professor_repetido: {
        Args: { p_conteudo: string; p_papel: string; p_professor: string }
        Returns: boolean
      }
      admin_certificados_emitidos_lote: {
        Args: {
          p_apostila?: string
          p_conteudo?: string
          p_depois_de?: string
          p_limite?: number
        }
        Returns: Json
      }
      admin_certificados_filtrados: {
        Args: {
          p_apostila?: string
          p_conteudo: string
          p_digitos: string
          p_texto: string
        }
        Returns: {
          apostila_id: string
          codigo: string
          compra_id: string
          conteudo_id: string
          conteudo_nome: string
          documento_numero: string
          email: string
          email_enviado_em: string
          emitido_em: string
          id: string
          identidade_editada_em: string
          identidade_editada_por: string
          legado_certificado_id: string
          nome: string
          reemissoes: number
          reemitido_em: string
          usuario_id: string
        }[]
      }
      admin_certificados_pendentes_lote: {
        Args: {
          p_apostila?: string
          p_conteudo?: string
          p_depois_de?: string
          p_limite?: number
        }
        Returns: Json
      }
      admin_certificados_professor_lista: {
        Args: { p_busca?: string; p_limite?: number; p_offset?: number }
        Returns: Json
      }
      admin_compras_aluno: {
        Args: { p_email?: string; p_usuario?: string }
        Returns: Json
      }
      admin_conceder_cortesia: {
        Args: {
          p_ajustar_reserva?: boolean
          p_dias?: number
          p_email: string
          p_estender?: boolean
          p_motivo?: string
          p_plano_id?: string
          p_quantidade?: number
          p_unidade?: string
        }
        Returns: Json
      }
      admin_confirmar_candidata_loja: {
        Args: { p_pendente: string }
        Returns: Json
      }
      admin_contratos_lista: {
        Args: { p_limite?: number; p_offset?: number }
        Returns: Json
      }
      admin_convites_buscar: {
        Args: { p_termo: string }
        Returns: {
          cortesia_liberada_em: string
          detalhe: string
          email_usado: string
          expira_em: string
          importado_em: string
          nome: string
          origem: string
          reservada_em: string
          telefone: string
          usuario_id: string
        }[]
      }
      admin_convites_resumo: {
        Args: Record<PropertyKey, never>
        Returns: {
          importados: number
          liberadas: number
          origem: string
          reservadas: number
          sem_uso: number
        }[]
      }
      admin_cortesias_lista: {
        Args: { p_limite?: number; p_offset?: number }
        Returns: Json
      }
      admin_definir_modelo_padrao: { Args: { p_modelo: string }; Returns: Json }
      admin_documentos_previa_voltar: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_documentos_voltar_geral: {
        Args: { p_esperado: number; p_faixa_geral: string }
        Returns: Json
      }
      admin_exclusao_buscar_contas: { Args: { p_termo: string }; Returns: Json }
      admin_exclusao_previa: { Args: { p_usuario: string }; Returns: Json }
      admin_exclusao_retomar: {
        Args: { p_acao: string; p_exclusao: string }
        Returns: Json
      }
      admin_exclusoes_lista: {
        Args: {
          p_busca?: string
          p_limite?: number
          p_offset?: number
          p_situacao?: string
        }
        Returns: Json
      }
      admin_legado_buscar: {
        Args: {
          p_email?: string
          p_limite?: number
          p_modelo?: string
          p_offset?: number
        }
        Returns: Json
      }
      admin_legado_emitidos_do_modelo: {
        Args: { p_depois_de?: string; p_limite?: number; p_modelo: string }
        Returns: Json
      }
      admin_liberacoes_lista: {
        Args: { p_limite?: number; p_offset?: number }
        Returns: Json
      }
      admin_liberar_curso: {
        Args: {
          p_conteudo: string
          p_email: string
          p_motivo?: string
          p_tipo?: string
          p_turma?: string
          p_valor?: number
        }
        Returns: Json
      }
      admin_modelos_apostilas_pagina: {
        Args: {
          p_busca?: string
          p_limite?: number
          p_offset?: number
          p_status?: string
        }
        Returns: Json
      }
      admin_modelos_pagina: {
        Args: {
          p_busca?: string
          p_limite?: number
          p_offset?: number
          p_status?: string
        }
        Returns: Json
      }
      admin_modelos_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          conteudo_id: string
          frente_path: string
          tem_frente: boolean
          tem_verso: boolean
          verso_path: string
        }[]
      }
      admin_pagina_limite: { Args: { p_limite: number }; Returns: number }
      admin_pagina_offset: { Args: { p_offset: number }; Returns: number }
      admin_prazos_exclusao_previa: {
        Args: { p_aluno?: number; p_equipe?: number }
        Returns: Json
      }
      admin_salvar_prazos_exclusao: {
        Args: {
          p_aluno: number
          p_aplicar_aluno?: boolean
          p_aplicar_equipe?: boolean
          p_equipe: number
        }
        Returns: Json
      }
      admin_turmas_index: {
        Args: {
          p_busca?: string
          p_estado?: string
          p_limite?: number
          p_offset?: number
        }
        Returns: Json
      }
      admin_vincular_compra_loja: {
        Args: {
          p_apostila?: string
          p_conteudo: string
          p_documento?: string
          p_email: string
          p_pendente: string
          p_turma?: string
        }
        Returns: Json
      }
      admin_vitrines_contagens: {
        Args: Record<PropertyKey, never>
        Returns: {
          n: number
          vitrine_id: string
        }[]
      }
      adotar_legado_do_usuario: { Args: { p_usuario: string }; Returns: number }
      alpaclass_abrir_acesso: { Args: { p_compra: string }; Returns: string }
      alpaclass_aluno_apagado: { Args: { p_email: string }; Returns: undefined }
      alpaclass_anonimizar: {
        Args: { p_email: string; p_usuario: string }
        Returns: number
      }
      alpaclass_candidatos_limpeza: {
        Args: { p_dia?: string }
        Returns: {
          aluno_id: number
          criado_pelo_foca: boolean
          email: string
          limpeza_status: string
          ultimo_acesso_em: string
          ultimo_fim: string
        }[]
      }
      alpaclass_compra_da_loja: {
        Args: { p_gateway: string; p_transacao: string }
        Returns: boolean
      }
      alpaclass_concluir: {
        Args: {
          p_acesso: string
          p_cursos?: number[]
          p_detalhe?: string
          p_erro?: string
          p_espera_s?: number
          p_resultado: string
        }
        Returns: boolean
      }
      alpaclass_curso_tem_outra_vigente: {
        Args: { p_curso: number; p_email: string; p_exceto?: string }
        Returns: boolean
      }
      alpaclass_cursos_a_congelar: { Args: { p_acesso: string }; Returns: Json }
      alpaclass_cursos_do_acesso: {
        Args: { p_acesso: string }
        Returns: number[]
      }
      alpaclass_desligar_cron: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      alpaclass_enfileirar_historico: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      alpaclass_entrega_do_sku: { Args: { p_sku: string }; Returns: number }
      alpaclass_finalizar_execucao: {
        Args: { p_resumo: Json }
        Returns: undefined
      }
      alpaclass_gravar_aluno: {
        Args: {
          p_aluno_id: number
          p_criado_em: string
          p_criado_pelo_foca: boolean
          p_email: string
          p_ultimo_acesso: string
        }
        Returns: undefined
      }
      alpaclass_iniciar_execucao: {
        Args: { p_segundos?: number }
        Returns: Json
      }
      alpaclass_ligar_cron: { Args: Record<PropertyKey, never>; Returns: Json }
      alpaclass_limpeza_concluir: {
        Args: {
          p_email: string
          p_erro?: string
          p_espera_s?: number
          p_resultado: string
        }
        Returns: boolean
      }
      alpaclass_limpeza_reservar: { Args: { p_limite?: number }; Returns: Json }
      alpaclass_meses_prazo: { Args: { p_tipo: string }; Returns: number }
      alpaclass_nome_produto: {
        Args: { p_alvo: string; p_item: string }
        Returns: string
      }
      alpaclass_pares_lidos: {
        Args: { p_pares: Json }
        Returns: {
          id: string
          numero: number
          sku: string
        }[]
      }
      alpaclass_pausar: { Args: { p_motivo: string }; Returns: Json }
      alpaclass_pedir_congelamento: {
        Args: { p_compra: string; p_motivo?: string }
        Returns: string
      }
      alpaclass_prazo: {
        Args: { p_pago_em: string; p_tipo: string }
        Returns: string
      }
      alpaclass_previa_historico: {
        Args: Record<PropertyKey, never>
        Returns: {
          compras: number
          destino: string
          produtos_sem_entrega: number
          status: string
          tipo: string
        }[]
      }
      alpaclass_produto_da_compra: {
        Args: {
          p_apostila: string
          p_conteudo: string
          p_documento: string
          p_tipo: string
        }
        Returns: string
      }
      alpaclass_produtos_para_sugestao: {
        Args: Record<PropertyKey, never>
        Returns: {
          id_produto_woo: string
          nome: string
        }[]
      }
      alpaclass_reabrir_parados: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      alpaclass_registrar_venda: {
        Args: {
          p_id_produto_woo: string
          p_nome: string
          p_sku: string
          p_telefone: string
          p_transacao: string
        }
        Returns: Json
      }
      alpaclass_reservar: { Args: { p_limite?: number }; Returns: Json }
      alpaclass_rotina_diaria: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      alpaclass_segredo: { Args: Record<PropertyKey, never>; Returns: string }
      alpaclass_sincronizar_produtos: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      apostila_emitivel_pelo_plano: {
        Args: { p_apostila: string; p_usuario: string }
        Returns: Json
      }
      apostila_tem_arte: { Args: { p_apostila: string }; Returns: boolean }
      apostilas_do_aluno: {
        Args: { p_apostila?: string }
        Returns: {
          area: string
          baixar: boolean
          capa: string
          categoria_id: string
          certificado_emitido: boolean
          comprada: boolean
          da_area_do_aluno: boolean
          descricao: string
          id: string
          ler: boolean
          link_woo: string
          motivo: string
          pode_comprar: boolean
          pode_emitir_pelo_plano: boolean
          preco_site: number
          previa: boolean
          situacao: string
          titulo: string
        }[]
      }
      areas_validas: { Args: { p_ids: string[] }; Returns: string[] }
      arrumar_fila_push: {
        Args: { p_orcamento?: string; p_pedaco?: number }
        Returns: Json
      }
      assinatura_vigente_de: {
        Args: { p_usuario: string }
        Returns: {
          assinatura_id: string
          cancelada: boolean
          certificado_incluso: boolean
          expira_em: string
          gateway: string
          ilimitado: boolean
          inclui_congresso: boolean
          plano_id: string
          plano_nome: string
        }[]
      }
      assinaturas_play_sem_registro: {
        Args: { p_idade_minima_min?: number; p_janela_horas?: number }
        Returns: {
          message_id: string
          produto: string
          purchase_token: string
          recebido_em: string
          resultado: string
        }[]
      }
      ativar_creditos_assinatura: {
        Args: {
          p_assinatura: string
          p_fim_periodo_pago?: string
          p_inicio?: string
          p_plano: string
        }
        Returns: undefined
      }
      atualizar_perfil:
        | {
            Args: {
              p_categoria_id?: string
              p_nome?: string
              p_perfil_tipo?: string
              p_telefone?: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_categoria_ids: string[]
              p_nome: string
              p_perfil_tipo: string
              p_telefone: string
            }
            Returns: Json
          }
      avaliar_emblemas: {
        Args: { p_origem?: string; p_usuario: string }
        Returns: number
      }
      aviso_do_ultimo_push_aberto: {
        Args: { p_ate?: string; p_usuario: string }
        Returns: string
      }
      barrar_conta_desativada: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      candidata_compra_loja: { Args: { p_pendente: string }; Returns: Json }
      capa_gravar_reducao: {
        Args: { p_execucao: string; p_itens: Json }
        Returns: Json
      }
      capa_regra: { Args: { p_itens: Json }; Returns: Json }
      capa_resolver: {
        Args: {
          p_exibida_antes: string
          p_exibida_nova: string
          p_insert: boolean
          p_original_antes: string
          p_original_nova: string
          p_reduzida_antes: string
          p_reduzida_nova: string
          p_reenvio_antes: string
          p_reenvio_novo: string
          p_usar: boolean
        }
        Returns: Record<string, unknown>
      }
      capas_em_uso: {
        Args: Record<PropertyKey, never>
        Returns: {
          campo: string
          chave: string
          id: string
          nome: string
          original: string
          reduzida: string
          reenvio: string
          situacao: string
          tipo: string
        }[]
      }
      capas_reducao_contagem: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      capas_reducao_fila: {
        Args: { p_depois?: string; p_limite?: number }
        Returns: Json
      }
      capas_reducao_finalizar: {
        Args: { p_execucao: string; p_falhas?: Json }
        Returns: Json
      }
      capas_reducao_historico: { Args: { p_limite?: number }; Returns: Json }
      capas_reducao_iniciar: { Args: { p_modo: string }; Returns: Json }
      capas_reducao_reenvio: {
        Args: { p_depois?: string; p_limite?: number }
        Returns: Json
      }
      capas_reducao_situacao: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      categoria_eh_do_aluno: { Args: { p_categoria: string }; Returns: boolean }
      certificado_de_compra_interna: {
        Args: { p_compra_id: string }
        Returns: boolean
      }
      completar_perfil:
        | {
            Args: {
              p_categoria_id: string
              p_nome: string
              p_perfil_tipo: string
              p_telefone: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_categoria_ids: string[]
              p_nome: string
              p_perfil_tipo: string
              p_telefone: string
            }
            Returns: Json
          }
      conceder_cortesia_usuario: {
        Args: {
          p_dias: number
          p_email: string
          p_origem: string
          p_plano_id?: string
          p_usuario: string
        }
        Returns: Json
      }
      conceder_creditos_pendentes: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      confirmar_pagamento_assinatura: {
        Args: { p_assinatura: string; p_fim_periodo_pago?: string }
        Returns: Json
      }
      conta_desativada: { Args: Record<PropertyKey, never>; Returns: boolean }
      conta_desativada_de: { Args: { p_usuario: string }; Returns: boolean }
      contar_certificados_pendentes: {
        Args: { p_apostila_id?: string; p_conteudo_id?: string }
        Returns: number
      }
      contar_compras_da_turma: { Args: { alvo: string }; Returns: number }
      contar_compras_do_conteudo: { Args: { alvo: string }; Returns: number }
      conteudo_tem_arte: { Args: { p_conteudo: string }; Returns: boolean }
      cpf_valido: { Args: { p: string }; Returns: boolean }
      credencial_push_vigente: {
        Args: { p_provedor: string }
        Returns: {
          criado_em: string
          jwt: string
        }[]
      }
      criar_turma: {
        Args: {
          p_ativa?: boolean
          p_cert_fecha?: string
          p_cert_reabre?: string
          p_conteudo: string
          p_divulgacao?: string
          p_encerramento?: string
          p_numero_inicial?: number
          p_reabertura?: boolean
          p_semana?: string
        }
        Returns: {
          ativa: boolean
          atualizado_em: string | null
          atualizado_por: string | null
          cert_fecha_em: string | null
          cert_reabre_em: string | null
          codigo: string
          conteudo_id: string
          criado_por: string | null
          data_divulgacao_inicio: string | null
          data_encerramento: string | null
          data_semana_aula: string | null
          eh_reabertura: boolean
          id: string
          numero_turma: number
        }
        SetofOptions: {
          from: "*"
          to: "turmas"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      devolver_push_do_dono: { Args: { p_dono: string }; Returns: number }
      dia_brasilia: { Args: { p: string }; Returns: string }
      disparar_alerta_push_email: {
        Args: {
          p_alerta: number
          p_antiga: string
          p_motivo: string
          p_paradas: number
        }
        Returns: undefined
      }
      disparar_alpaclass_sync: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_exclusoes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_importacao_origens: {
        Args: { p_desde?: string }
        Returns: undefined
      }
      disparar_lancamentos_lojas: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_limpeza_ajuda: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_meta_capi: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_notificacoes_agendadas: {
        Args: { p_horario: string }
        Returns: undefined
      }
      disparar_push_pendentes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_resgate_assinaturas_play: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      documento_eh_do_usuario: {
        Args: { p_documento: string }
        Returns: boolean
      }
      documentos_do_aluno: {
        Args: { p_documento?: string }
        Returns: {
          area: string
          baixar: boolean
          capa: string
          categoria_id: string
          comprado: boolean
          da_area_do_aluno: boolean
          descricao: string
          id: string
          ler: boolean
          link_woo: string
          motivo: string
          pode_comprar: boolean
          situacao: string
          sku_app: string
          temas: Json
          titulo: string
        }[]
      }
      eh_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      eh_equipe: { Args: Record<PropertyKey, never>; Returns: boolean }
      eh_lembrete: { Args: { p_tipo: string }; Returns: boolean }
      eh_operador: { Args: Record<PropertyKey, never>; Returns: boolean }
      emblemas_retroativo_lote: { Args: { p_limite?: number }; Returns: Json }
      entregar_aviso_admin: {
        Args: { p_aviso: string; p_usuarios: string[] }
        Returns: number
      }
      exclusao_acesso_que_perde: { Args: { p_usuario: string }; Returns: Json }
      exclusao_aguardar_apple: {
        Args: { p_exclusao: string }
        Returns: undefined
      }
      exclusao_assinaturas_renovando: {
        Args: { p_usuario: string }
        Returns: {
          assinatura_id: string
          expira_em: string
          gateway: string
          plano_nome: string
          produto_loja: string
          status: string
        }[]
      }
      exclusao_concluir: {
        Args: { p_email_hmac: string; p_exclusao: string; p_resultado: Json }
        Returns: boolean
      }
      exclusao_congelar: { Args: { p_exclusao: string }; Returns: number }
      exclusao_desativar: { Args: { p_exclusao: string }; Returns: undefined }
      exclusao_desvincular: { Args: { p_exclusao: string }; Returns: Json }
      exclusao_devolucao_preparar: {
        Args: { p_alvo: string; p_devolucao: string }
        Returns: undefined
      }
      exclusao_devolucao_resultado: {
        Args: {
          p_definitivo?: boolean
          p_detalhe: string
          p_devolucao: string
          p_devolvido_segundos?: number
          p_nova_expira: string
          p_ok: boolean
        }
        Returns: undefined
      }
      exclusao_eh_equipe: { Args: { p_usuario: string }; Returns: boolean }
      exclusao_email_final: {
        Args: { p_exclusao: string }
        Returns: {
          assunto: string | null
          criado_em: string
          dados: NonNullable<Json>
          enviado_em: string | null
          erro: string | null
          exclusao_id: string
          id: string
          lembrete_de: string | null
          reservado_ate: string | null
          status: string
          tentativas: number
          tipo: string
        }
        SetofOptions: {
          from: "*"
          to: "exclusoes_emails"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      exclusao_email_resultado: {
        Args: {
          p_assunto: string
          p_email: string
          p_erro: string
          p_ok: boolean
        }
        Returns: undefined
      }
      exclusao_enfileirar_email: {
        Args: { p_dados?: Json; p_exclusao: string; p_tipo: string }
        Returns: undefined
      }
      exclusao_falhou: {
        Args: { p_erro: string; p_exclusao: string }
        Returns: undefined
      }
      exclusao_marcar_sem_volta: {
        Args: { p_exclusao: string }
        Returns: boolean
      }
      exclusao_pausar: {
        Args: { p_exclusao: string; p_motivo: string }
        Returns: undefined
      }
      exclusao_prazo_atual: { Args: { p_tipo: string }; Returns: number }
      exclusao_prazo_minimo: { Args: { p_tipo: string }; Returns: number }
      exclusao_reativar: {
        Args: { p_exclusao: string; p_por: string; p_status: string }
        Returns: Json
      }
      exclusao_segredo: { Args: { p_nome: string }; Returns: string }
      exclusao_sem_volta: { Args: { p_exclusao: string }; Returns: boolean }
      exclusoes_devolucoes_reservar: {
        Args: { p_lote?: number }
        Returns: {
          assinatura_id: string
          codigo: string
          exclusao_id: string
          expira_em: string
          gateway: string
          id: string
          segundos: number
          tentativas: number
        }[]
      }
      exclusoes_emails_reservar: {
        Args: { p_lote?: number }
        Returns: {
          apagar_em: string
          dados: Json
          devolucoes: Json
          email: string
          exclusao_id: string
          exclusao_tipo: string
          id: string
          nome: string
          tipo: string
        }[]
      }
      exclusoes_lembretes_enfileirar: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      exclusoes_reservar_vencidas: {
        Args: { p_lote?: number }
        Returns: {
          aguardando_apple_desde: string | null
          apagar_em: string
          apagar_sem_email: boolean
          encerrada_em: string | null
          encerrada_por: string | null
          era_equipe: boolean
          executada_em: string | null
          id: string
          iniciada_em: string
          iniciada_por: string | null
          motivo: string | null
          pausada_motivo: string | null
          prazo_dias: number
          reservada_ate: string | null
          resultado: Json | null
          sem_volta_desde: string | null
          status: string
          tentativas: number
          tipo: string
          ultimo_erro: string | null
          usuario_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "exclusoes_agendadas"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      faixa_do_documento: { Args: { p_documento: string }; Returns: Json }
      fechar_pendente_ja_registrada: {
        Args: { p_order_id: string; p_purchase_token: string }
        Returns: string
      }
      fechar_push_lote: { Args: { p_resultados: Json }; Returns: number }
      gerar_notificacoes_agendadas: {
        Args: { p_horario: string }
        Returns: {
          criadas: number
          tipo: string
        }[]
      }
      gerar_notificacoes_tipo: {
        Args: { p_hoje?: string; p_tipo: string }
        Returns: number
      }
      gravar_areas_do_usuario: {
        Args: { p_ids: string[]; p_uid: string }
        Returns: string
      }
      guardar_credencial_push: {
        Args: { p_jwt: string; p_provedor: string; p_rejeitada?: string }
        Returns: {
          criado_em: string
          jwt: string
        }[]
      }
      hoje_brasilia: { Args: Record<PropertyKey, never>; Returns: string }
      inicio_dia_brasilia: { Args: { p: string }; Returns: string }
      instagram_alyne_ate: { Args: Record<PropertyKey, never>; Returns: string }
      legado_adotar_pendentes: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      legado_vinculo_adotavel: {
        Args: { p_cpf_conta: string; p_cpf_vinculo: string; p_email: string }
        Returns: boolean
      }
      liberar_cortesia: {
        Args: { p_email: string; p_telefone: string }
        Returns: Json
      }
      limpar_cliques_campanha: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      limpar_eventos_antigos: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      limpar_meta_eventos: { Args: Record<PropertyKey, never>; Returns: number }
      marcar_emblemas_comemorados: {
        Args: { p_ids: string[] }
        Returns: number
      }
      marcar_lida: { Args: { p_id?: string }; Returns: number }
      meta_enfileirar: {
        Args: {
          p_event_id: string
          p_evento: string
          p_moeda?: string
          p_usuario: string
          p_valor?: number
        }
        Returns: number
      }
      meta_eventos_fechar: { Args: { p_resultados: Json }; Returns: number }
      meta_eventos_lote: {
        Args: { p_limite?: number }
        Returns: {
          email_hash: string
          event_id: string
          event_time: string
          evento: string
          external_id: string
          fbc: string
          fbp: string
          fn_hash: string
          id: number
          ip: string
          ln_hash: string
          moeda: string
          ph_hash: string
          tentativas: number
          user_agent: string
          valor: number
        }[]
      }
      meta_hash: { Args: { p: string }; Returns: string }
      meu_teste_gratis: { Args: Record<PropertyKey, never>; Returns: Json }
      meus_certificados_legado: {
        Args: Record<PropertyKey, never>
        Returns: {
          arquivo_path: string
          codigo: string
          conteudo_id: string
          curso: string
          ebook_url: string
          emitido_em: string
          legado_id: string
          status: string
        }[]
      }
      meus_conteudos: {
        Args: Record<PropertyKey, never>
        Returns: {
          acesso_ate: string
          aulas_concluidas: number
          capa_vertical: string
          conteudo_id: string
          imagem: string
          nome: string
          origem: string
          proxima_aula: string
          tem_apostila: boolean
          total_aulas: number
          ultima_atividade: string
        }[]
      }
      meus_conteudos_aba: {
        Args: { p_bloco?: string; p_completo?: boolean }
        Returns: {
          acesso_ate: string
          aulas_concluidas: number
          baixar: boolean
          bloco: string
          capa: string
          categoria_id: string
          comprado: boolean
          da_area: boolean
          gratis_ate: string
          iniciado: boolean
          item_id: string
          liberado: boolean
          motivo: string
          posicao: number
          tipo: string
          titulo: string
          total_aulas: number
          total_bloco: number
        }[]
      }
      meus_emblemas: {
        Args: Record<PropertyKey, never>
        Returns: {
          area_nome: string
          arquivo: string
          comemorar: boolean
          como_ganhar: string
          conquistado: boolean
          conquistado_em: string
          id: string
          nome: string
          tipo: string
        }[]
      }
      minha_exclusao: { Args: Record<PropertyKey, never>; Returns: Json }
      minhas_notificacoes: {
        Args: { p_limite?: number }
        Returns: {
          corpo: string
          criado_em: string
          dados: Json
          id: string
          lida_em: string
          link: string
          tipo: string
          titulo: string
        }[]
      }
      nomes_equipe: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          nome: string
        }[]
      }
      notificacao_ligada: {
        Args: { p_tipo: string; p_usuario: string }
        Returns: boolean
      }
      notificacoes_nao_lidas: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      notificar: {
        Args: {
          p_chave?: string
          p_corpo: string
          p_dados?: Json
          p_link?: string
          p_tipo: string
          p_titulo: string
          p_usuario: string
        }
        Returns: string
      }
      oferta_focaflix: { Args: { p_plataforma?: string }; Returns: Json }
      onboarding_deve_mostrar: {
        Args: {
          u: Omit<
            Database["public"]["Tables"]["usuarios"]["Row"],
            Database["public"]["Tables"]["usuarios"]["ComputedFields"]
          >
        }
        Returns: boolean
      }
      origem_normalizada:
        | { Args: { p_campanha: string; p_origem: string }; Returns: string }
        | {
            Args: { p_campanha: string; p_dia: string; p_origem: string }
            Returns: string
          }
      painel_alunos_por_area: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      painel_antes_depois: { Args: { p_lancamento_id: string }; Returns: Json }
      painel_emblemas: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_estornos: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_eventos: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_fila_push: { Args: Record<PropertyKey, never>; Returns: Json }
      painel_funil_teste: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_indicacoes: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_instalacoes_origem: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_janela_lancamento: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_lancamentos: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_liberacoes_manuais: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_meta_capi: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_metricas: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_popup_focaflix: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_renovacoes_desde: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      painel_resumo: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_retencao_comparacao: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_retencao_d1_d7: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_retencao_longa: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_retencao_semanal: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_testes: {
        Args: { p_fim: string; p_inicio: string }
        Returns: Json
      }
      painel_valida_janela: {
        Args: { p_fim: string; p_inicio: string }
        Returns: boolean
      }
      pegar_vez_entrega_push: {
        Args: { p_dono: string; p_segundos?: number }
        Returns: boolean
      }
      peso_do_plano: {
        Args: {
          p_certificado_incluso?: boolean
          p_creditos_por_periodo: number
          p_tipo_periodo: string
        }
        Returns: number
      }
      planos_seteplay: {
        Args: { p_incluir_sem_certificado?: boolean; p_plataforma?: string }
        Returns: {
          certificado_incluso: boolean
          creditos_por_periodo: number
          inclui_congresso: boolean
          link_checkout: string
          nome: string
          preco: number
          produto_play: string
          produto_play_parcelado: string
          tipo_periodo: string
        }[]
      }
      popup_focaflix: { Args: { p_plataforma?: string }; Returns: Json }
      popup_teste_gratis: { Args: { p_canal?: string }; Returns: Json }
      previa_periodo_certificado: {
        Args: { p_conteudo: string; p_origem?: string; p_turma?: string }
        Returns: {
          fim: string
          inicio: string
          regra: string
        }[]
      }
      processar_avisos_novo_na_area: {
        Args: { p_lote?: number; p_orcamento?: string }
        Returns: Json
      }
      processar_creditos_seteplay: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      produto: {
        Args: {
          ct: Omit<
            Database["public"]["Tables"]["certificados"]["Row"],
            Database["public"]["Tables"]["certificados"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      produto_focaflix: { Args: { p_plataforma?: string }; Returns: string }
      proximo_codigo_turma: {
        Args: {
          p_conteudo: string
          p_numero_inicial?: number
          p_reabertura?: boolean
          p_semana?: string
        }
        Returns: {
          anterior_codigo: string
          codigo: string
          eh_reabertura: boolean
          gap_dias: number
          numero_inicial_aplicado: boolean
          numero_turma: number
          tipo: string
        }[]
      }
      proximo_passo: { Args: Record<PropertyKey, never>; Returns: Json }
      push_ligado: {
        Args: { p_tipo: string; p_usuario: string }
        Returns: boolean
      }
      push_valido_ate: {
        Args: { p_criado_em: string; p_tipo: string }
        Returns: string
      }
      recuperar_minha_conta: { Args: Record<PropertyKey, never>; Returns: Json }
      reemitir_nota: {
        Args: { p_compra: string; p_sem_email?: boolean }
        Returns: number
      }
      registrar_clique_campanha: {
        Args: {
          p_campanha: string
          p_destino: string
          p_familia: string
          p_fbc?: string
          p_fbclid?: string
          p_fbp?: string
          p_ip: unknown
          p_user_agent: string
        }
        Returns: number
      }
      registrar_compra_loja_por_intencao: {
        Args: {
          p_intencao: string
          p_order_id: string
          p_pago_em: string
          p_purchase_token: string
          p_sku: string
          p_usuario_loja: string
          p_valor: number
        }
        Returns: Json
      }
      registrar_download_certificado: {
        Args: { p_acao: string; p_canal: string; p_certificado: string }
        Returns: boolean
      }
      registrar_estorno_compra: {
        Args: { p_compra: string; p_motivo: string }
        Returns: Json
      }
      registrar_evento: {
        Args: { p_referencia?: string; p_tipo: string }
        Returns: boolean
      }
      registrar_intencao_compra: {
        Args: {
          p_apostila?: string
          p_conteudo?: string
          p_documento?: string
          p_sku: string
          p_turma?: string
        }
        Returns: Json
      }
      registrar_onboarding_visto: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      regra_compra_apostila: {
        Args: { p_apostila: string; p_usuario?: string }
        Returns: Json
      }
      regra_compra_documento: {
        Args: { p_documento: string; p_usuario?: string }
        Returns: Json
      }
      relogios_turma: {
        Args: {
          p_encerramento: string
          p_fecha: string
          p_hoje: string
          p_reabre: string
          p_semana: string
        }
        Returns: {
          carrinho_aberto: boolean
          certificado_ate_em: string
          certificado_reabre_em: string
          fim_aulas_em: string
        }[]
      }
      reparar_perfil_proprio: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      reprocessar_meu_certificado: {
        Args: { p_certificado: string }
        Returns: Json
      }
      reservar_push_pendentes: {
        Args: { p_aviso?: string; p_dono?: string; p_limite?: number }
        Returns: {
          corpo: string
          id: string
          link: string
          tipo: string
          titulo: string
          usuario_id: string
        }[]
      }
      rodar_notificacoes_tipo: {
        Args: {
          p_hoje?: string
          p_horario: string
          p_origem?: string
          p_tipo: string
        }
        Returns: number
      }
      rpc_acesso_conteudo: {
        Args: { p_conteudo: string; p_usuario?: string }
        Returns: {
          acesso_ate: string
          assinante: boolean
          assinatura_cancelada: boolean
          assinatura_expira_em: string
          assinatura_id: string
          avulso_vigente: boolean
          carrinho_aberto: boolean
          carrinho_fechado: boolean
          cert_comprado: boolean
          cert_fecha_em: string
          cert_reabre_em: string
          certificado_a_parte: boolean
          certificado_ate_em: string
          certificado_emitido: boolean
          certificado_reabre_em: string
          certificados_liberam_em: string
          conteudo_id: string
          data_encerramento: string
          data_semana_aula: string
          dias_restantes: number
          eh_reabertura: boolean
          em_breve: boolean
          em_trial: boolean
          fim_aulas_em: string
          hoje: string
          link_hotmart: string
          link_hotmart_certificado: string
          motivo_acesso: string
          plano_ilimitado: boolean
          plano_nome: string
          pode_comprar_avulso: boolean
          pode_comprar_certificado: boolean
          tela: string
          tem_acesso: boolean
          tipo: string
          turma_exibida_estado: string
          turma_exibida_id: string
          turma_paga: boolean
          turma_referencia_id: string
          turma_referencia_passada: boolean
        }[]
      }
      rpc_apostilas_emitiveis_pelo_plano: {
        Args: Record<PropertyKey, never>
        Returns: {
          apostila_id: string
          area: string
          capa: string
          categoria_id: string
          da_area_do_aluno: boolean
          titulo: string
        }[]
      }
      rpc_aulas_liberadas: {
        Args: { p_conteudo: string; p_usuario?: string }
        Returns: {
          abre_em: string
          concluida: boolean
          item_id: string
          liberada: boolean
          link: string
          modulo_aberto: boolean
          modulo_abre_em: string
          modulo_id: string
          modulo_indice: number
          modulo_nome: string
          motivo: string
          nome: string
          ordem: number
          tipo: string
        }[]
      }
      rpc_certificados_a_venda: {
        Args: Record<PropertyKey, never>
        Returns: {
          categoria_id: string
          categoria_nome: string
          conteudo_id: string
          criado_em: string
          da_area_do_aluno: boolean
          imagem: string
          nome: string
          preco_certificado: number
          tipo: string
          turma_estado: string
          turma_id: string
        }[]
      }
      rpc_emitiveis_pelo_plano: {
        Args: Record<PropertyKey, never>
        Returns: {
          categoria_id: string
          categoria_nome: string
          conteudo_id: string
          criado_em: string
          da_area_do_aluno: boolean
          imagem: string
          nome: string
          tipo: string
        }[]
      }
      rpc_materiais_liberados: {
        Args: { p_conteudo: string; p_usuario?: string }
        Returns: {
          abre_em: string
          libera_no_dia: number
          liberado: boolean
          link: string
          material_id: string
          motivo: string
          nome: string
          ordem: number
          tipo: string
        }[]
      }
      saldo_creditos: { Args: { p_assinatura: string }; Returns: number }
      situacao: {
        Args: {
          ct: Omit<
            Database["public"]["Tables"]["certificados"]["Row"],
            Database["public"]["Tables"]["certificados"]["ComputedFields"]
          >
        }
        Returns: string
      }
      sku_da_loja: {
        Args: { p_sku: string }
        Returns: {
          apostila: boolean
          assinatura: boolean
          avulso: boolean
          documento: boolean
          tipo_conteudo: string
        }[]
      }
      solicitar_certificado_apostila_plano: {
        Args: { p_apostila: string }
        Returns: Json
      }
      solicitar_certificado_assinatura: {
        Args: { p_conteudo: string }
        Returns: Json
      }
      solicitar_minha_exclusao: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      soltar_vez_entrega_push: {
        Args: { p_dono: string; p_erro?: string }
        Returns: undefined
      }
      substituir_instalacoes_origem: {
        Args: { p_linhas: Json; p_loja: string }
        Returns: number
      }
      telefone_e164_br: { Args: { p: string }; Returns: string }
      teste_gratis_disponivel: { Args: { p_usuario: string }; Returns: boolean }
      tipos_da_rodada: { Args: { p_horario: string }; Returns: string[] }
      top_conteudos_assistidos: {
        Args: { limite?: number }
        Returns: {
          alunos: number
          conteudo_id: string
        }[]
      }
      usuario_alvo: { Args: { p_usuario: string }; Returns: string }
      validar_certificado: {
        Args: { p_codigo: string }
        Returns: {
          curso: string
          emitido_em: string
          nome: string
          periodo_fim: string
          periodo_inicio: string
          tipo: string
        }[]
      }
      vigiar_fila_push: { Args: Record<PropertyKey, never>; Returns: number }
      vincular_compras_ao_email: {
        Args: { p_email: string; p_usuario: string }
        Returns: undefined
      }
      vincular_origem: {
        Args: {
          p_campanha_certa?: string
          p_familia: string
          p_fbc?: string
          p_fbp?: string
          p_ip: unknown
          p_usuario: string
        }
        Returns: Json
      }
      zerar_creditos_encerrados: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
