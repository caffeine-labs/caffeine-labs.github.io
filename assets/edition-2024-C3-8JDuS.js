import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{ht as t}from"./routing-DRcpCK2o.js";import{i as n,n as r,r as i,t as a}from"./chapter-page-BUpX0mqy.js";var o=e({default:()=>d,frontmatter:()=>u,headings:()=>l}),s={jsx:i,jsxs:n,Fragment:r},c=Function(`__solidJsx`,`__solidWeb`,`const Fragment = __solidJsx.Fragment;
const jsx = __solidJsx.jsx;
const jsxs = __solidJsx.jsxs;
const frontmatter = void 0;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    code: "code",
    em: "em",
    figcaption: "figcaption",
    figure: "figure",
    h2: "h2",
    li: "li",
    ol: "ol",
    p: "p",
    pre: "pre",
    span: "span",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...props.components
  }, {Callout, KeyPoints, Lede} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!KeyPoints) _missingMdxReference("KeyPoints", true);
  if (!Lede) _missingMdxReference("Lede", true);
  return jsxs(Fragment, {
    children: [jsx(Lede, {
      children: jsx(_components.p, {
        children: "Редакции — это выбираемые варианты правил одного и того же языка: тот же компилятор, тот же MIR, тот же crates.io.\\r\\nRust 2024 (1.85+) — маленькая редакция с тремя видами изменений: области уничтожения теперь\\r\\nсовпадают с порядком чтения, правила захвата и шаблонов ужесточены, а unsafe должен называть то,\\r\\nчто он делает. Это приложение — миграция такой, какая она есть на самом деле: на что жалуется\\r\\nкомпилятор, в каком порядке и что значит каждая жалоба."
      })
    }), "\\n", jsx(_components.h2, {
      id: "что-такое-редакция",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#что-такое-редакция",
        children: "Что такое редакция"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "edition"
      }), " в ", jsx(_components.code, {
        children: "Cargo.toml"
      }), " выбирает семантику для ", jsx(_components.strong, {
        children: "одного крейта"
      }), ". Зависимости сохраняют свою\\r\\nредакцию; они работают вместе, потому что всё опускается до одного внутреннего представления. Это\\r\\nделает миграцию локальным решением — и делает небрежное решение ломающим изменением для ", jsx(_components.em, {
        children: "ваших"
      }), "\\r\\nпользователей: одновременный подъём ", jsx(_components.code, {
        children: "rust-version"
      }), " и ", jsx(_components.code, {
        children: "edition"
      }), " отрезает всех, кто на старом\\r\\nтулчейне."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "toml",
        "data-theme": "one-dark-pro",
        children: "Cargo.toml"
      }), jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "toml",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "toml",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[package]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "edition"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"2024\\""
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "      # language semantics; implies resolver = \\"3\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "rust-version"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"1.85\\""
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: " # minimum compiler; resolver 3 refuses newer deps that need more"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "edition"
        }), " — это не версия тулчейна. ", jsx(_components.code, {
          children: "rustc 1.100.1"
        }), " компилирует код 2015, 2018, 2021 и 2024."]
      }), "\\n", jsxs(_components.li, {
        children: ["Редакция 2024 требует 1.85. Её подъём — semver-minor для приложения и semver-major для\\r\\nбиблиотеки, чей ", jsx(_components.code, {
          children: "rust-version"
        }), " никто не закреплял."]
      }), "\\n", jsxs(_components.li, {
        children: ["Виртуальные рабочие пространства ", jsx(_components.strong, {
          children: "не"
        }), " наследуют resolver от участника: задайте\\r\\n", jsx(_components.code, {
          children: "resolver = \\"3\\""
        }), " в ", jsx(_components.code, {
          children: "[workspace]"
        }), " явно."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "миграция-по-порядку",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#миграция-по-порядку",
        children: "Миграция по порядку"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Сначала прогоните всё на старой редакции. ", jsx(_components.code, {
        children: "cargo fix --edition"
      }), " пишет код, который компилируется\\r\\nпод ", jsx(_components.em, {
        children: "обеими"
      }), " редакциями, поэтому каждый шаг ниже обратим до последнего."]
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo update"
        }), " — proc-макросы и build-скрипты из других крейтов должны знать о редакции."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo fix --edition"
        }), " — применяет группу линтов ", jsx(_components.code, {
          children: "rust-2024-compatibility"
        }), " (вы всё ещё на 2021)."]
      }), "\\n", jsxs(_components.li, {
        children: ["Отредактируйте ", jsx(_components.code, {
          children: "Cargo.toml"
        }), ": ", jsx(_components.code, {
          children: "edition = \\"2024\\""
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo build --workspace --all-targets"
        }), " и ", jsx(_components.code, {
          children: "cargo test --all-features"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo clippy -- -D warnings"
        }), ", затем ", jsx(_components.code, {
          children: "cargo fmt"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: ["Просмотрите два линта, которые ", jsx(_components.code, {
          children: "cargo fix"
        }), " ", jsx(_components.em, {
          children: "не"
        }), " перепишет за вас: ", jsx(_components.code, {
          children: "if_let_rescope"
        }), " и\\r\\n", jsx(_components.code, {
          children: "tail_expr_drop_order"
        }), ". Оба про порядок уничтожения, и оба требуют человеческого решения."]
      }), "\\n"]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "Автоматические исправления останавливаются раньше семантики",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "cargo fix"
        }), " сохраняет поведение, поэтому переписывает ", jsx(_components.code, {
          children: "if let"
        }), " в ", jsx(_components.code, {
          children: "match"
        }), ", чтобы сохранить старое\\r\\nвремя жизни временного значения. Часто это противоположность тому, что вам нужно: новое, более\\r\\nкороткое время жизни обычно и есть исправление бага. Прочитайте каждый переписанный ", jsx(_components.code, {
          children: "if let"
        }), " и\\r\\nверните те, где более раннее уничтожение корректно."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "области-уничтожения-теперь-совпадают-с-порядком-чтения",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#области-уничтожения-теперь-совпадают-с-порядком-чтения",
        children: "Области уничтожения теперь совпадают с порядком чтения"
      })
    }), "\\n", jsx(_components.p, {
      children: "Два изменения, оба про временные значения, которые жили дольше кода, их создавшего."
    }), "\\n", jsxs(_components.p, {
      children: [jsxs(_components.strong, {
        children: ["Scrutinee в ", jsx(_components.code, {
          children: "if let"
        }), "."]
      }), " Временные значения из scrutinee уничтожаются до запуска ветки ", jsx(_components.code, {
        children: "else"
      }), ".\\r\\nКлассический случай — блокировка, удерживаемая через собственный путь ошибки, что раньше приводило\\r\\nк deadlock:"]
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "sync"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "RwLock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ";"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " enable"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "flag"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "RwLock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Option"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "bool"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">>) {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    if"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " let"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Some"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "current"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "flag"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "read"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "unwrap"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "        println!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"already "
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "current"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "    } "
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "else"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "        // 2021: the read lock is still alive here — deadlock on write()"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "        // 2024: the read guard was dropped before entering else"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "        *"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "flag"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "write"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "unwrap"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Some"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "true"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "    }"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.strong, {
        children: "Хвостовые выражения."
      }), " Временное значение в финальном выражении блока, функции или замыкания\\r\\nуничтожается до локальных переменных блока, а не после них:"]
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "cell"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "RefCell"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ";"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " len_of"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "cell"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "RefCell"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "String"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">) "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " usize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // 2021: error[E0597] — \`cell\` drops while the borrow temporary is still alive"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // 2024: compiles; the borrow is released first"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    cell"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "borrow"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "len"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            })
          })]
        })
      })
    }), "\\n", jsx(_components.p, {
      children: "Сужение бьёт и в другую сторону. Блок, чей хвост — ссылка на временное значение, больше не продлевает\\r\\nэто временное значение за пределы блока:"
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " narrowed"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // 2021: fine. 2024: error — the String dies at the end of the block."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " n"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "String"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"1234\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") }"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "len"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "();"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Fix: name it, so the borrow lives into the next statement."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " text"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "String"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"1234\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") };"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " n"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " text"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "len"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "();"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "    println!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "n"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Если вы действительно полагались на старое, более длинное время жизни, ", jsx(_components.code, {
        children: "match"
      }), " всё ещё продлевает\\r\\nscrutinee до конца инструкции — переписывание, которое предлагает ", jsx(_components.code, {
        children: "cargo fix"
      }), ", это именно оно, и оно\\r\\nкорректно, когда guard должен остаться живым."]
    }), "\\n", jsx(_components.h2, {
      id: "impl-trait-захватывает-каждое-время-жизни-в-области-видимости",
      children: jsxs(_components.a, {
        className: "heading-anchor",
        href: "#impl-trait-захватывает-каждое-время-жизни-в-области-видимости",
        children: [jsx(_components.code, {
          children: "impl Trait"
        }), " захватывает каждое время жизни в области видимости"]
      })
    }), "\\n", jsxs(_components.p, {
      children: ["До 2024 return-position ", jsx(_components.code, {
        children: "impl Trait"
      }), " захватывал только обобщённые времена жизни, которые фигурировали\\r\\nв его ограничениях. Теперь он захватывает ", jsx(_components.strong, {
        children: "все"
      }), " времена жизни и параметры типа в области видимости,\\r\\nсовпадая с тем, что уже делали ", jsx(_components.code, {
        children: "async fn"
      }), " и методы в impl трейта. Код, который возвращал непрозрачный\\r\\nтип и потом требовал ", jsx(_components.code, {
        children: "'static"
      }), ", ломается:"]
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " capture"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "_"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ()) "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Sized"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { () }"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 2021: fine, \`'a\` was not captured. 2024: error, the opaque type now borrows \`'a\`."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " reuse"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "x"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ()) "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Sized"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " 'static"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "capture"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "x"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") }"
            })]
          })]
        })
      })
    }), "\\n", jsx(_components.p, {
      children: "Два ремонта, и выбор — это решение по API:"
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " capture"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "_"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ()) "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Sized"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { () }"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 1. Declare the capture: the hidden type does borrow \`'a\`, so name it — and the \`'static\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//    promise goes away, because the result now borrows its argument."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " reuse"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "x"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ()) "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Sized"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " use"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'a"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "> { "
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "capture"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "x"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") }"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 2. Stop borrowing: a version of \`capture\` that takes no reference captures nothing,"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//    so \`'static\` is still honest."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " reuse_owned"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Sized"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " 'static"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "capture_owned"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() }"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " capture_owned"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Sized"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { () }"
            })]
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "use<..>"
      }), " (1.82+) — это точный захват: ", jsx(_components.code, {
        children: "use<>"
      }), " не захватывает ничего, ", jsx(_components.code, {
        children: "use<'a, T>"
      }), " называет ровно\\r\\nто, что скрытый тип может упоминать. Он заменяет старые трюки с ", jsx(_components.code, {
        children: "Captures<...>"
      }), " и ", jsx(_components.code, {
        children: "T: 'a"
      }), " и работает\\r\\nна любой редакции, поэтому это ещё и безопасный промежуточный шаг, пока зависимости догоняют."]
    }), "\\n", jsx(Callout, {
      kind: "tip",
      title: "Когда избыточный захват — правильный ответ",
      children: jsxs(_components.p, {
        children: ["Избыточный захват — проблема только если непрозрачный тип должен пережить заимствования. Для\\r\\nитератора или future, который действительно читает из входа, захват времени жизни — это то, что\\r\\nнужно; не добавляйте ", jsx(_components.code, {
          children: "use<>"
        }), " рефлекторно. Линт ", jsx(_components.code, {
          children: "impl_trait_overcaptures"
        }), " отмечает такие случаи;\\r\\nрешайте по каждому."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "шаблоны-явно-или-эргономично--но-не-вместе",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#шаблоны-явно-или-эргономично--но-не-вместе",
        children: "Шаблоны: явно или эргономично — но не вместе"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["2024 запрещает смешивать match-эргономику с явными режимами привязки. Когда режим привязки по\\r\\nумолчанию не ", jsx(_components.code, {
        children: "move"
      }), " (то есть когда шаблон уже пропустил ссылку), нельзя писать ", jsx(_components.code, {
        children: "mut"
      }), ", ", jsx(_components.code, {
        children: "ref"
      }), ",\\r\\n", jsx(_components.code, {
        children: "ref mut"
      }), ", ", jsx(_components.code, {
        children: "&"
      }), " или ", jsx(_components.code, {
        children: "&mut"
      }), "."]
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "2021 (принималось)"
          }), jsx(_components.th, {
            children: "2024"
          }), jsx(_components.th, {
            children: "Почему"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "let [x, mut y] = &[(), ()];"
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "let &[ref x, mut y] = &[(), ()];"
            })
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "mut"
            }), " тихо сбрасывал режим привязки в ", jsx(_components.code, {
              children: "move"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "let [ref x] = &[()];"
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "let [x] = &[()];"
            })
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "ref"
            }), " был лишним — эргономика уже заимствовала"]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "let [&x, y] = &[&(), &()];"
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "let &[&x, ref y] = &[&(), &()];"
            })
          }), jsxs(_components.td, {
            children: ["один ", jsx(_components.code, {
              children: "&"
            }), " снимал два уровня ссылки"]
          })]
        })]
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Правило механическое: либо напишите каждую ссылку в шаблоне, либо не пишите ни одной. Итоговые типы\\r\\nне меняются — линт миграции (", jsx(_components.code, {
        children: "rust_2024_incompatible_pat"
      }), ") переписывает в полностью явную форму,\\r\\nпоэтому код продолжает компилироваться одинаково на обеих редакциях."]
    }), "\\n", jsx(_components.h2, {
      id: "unsafe-должен-быть-видимым",
      children: jsxs(_components.a, {
        className: "heading-anchor",
        href: "#unsafe-должен-быть-видимым",
        children: [jsx(_components.code, {
          children: "unsafe"
        }), " должен быть видимым"]
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Четыре отдельных ужесточения, все в одну сторону: ключевое слово помечает ", jsx(_components.em, {
        children: "операцию"
      }), ", а не функцию\\r\\nили файл вокруг неё."]
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 1. extern blocks are unsafe; individual items may be declared safe."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "unsafe"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " extern"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"C\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    pub"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " safe"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " sqrt"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "x"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " f64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " f64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ";"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    pub"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " unsafe"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " strlen"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "p"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "const"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "ffi"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "c_char"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " usize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ";"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 2. Attributes with soundness requirements are wrapped."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "#"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "unsafe"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "no_mangle"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")]"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "pub"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " extern"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"C\\""
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " tick"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() {}"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 3. An unsafe fn no longer makes its whole body an unsafe block."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "unsafe"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " unchecked"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "bytes"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "], "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "index"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " usize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "->"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // SAFETY: the caller guarantees index < bytes.len()"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    unsafe"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "*"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "bytes"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "get_unchecked"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "index"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") }"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "unsafe_op_in_unsafe_fn"
      }), " предупреждает по умолчанию в 2024 (в новом коде делайте deny), а\\r\\n", jsx(_components.code, {
        children: "no_mangle"
      }), ", ", jsx(_components.code, {
        children: "export_name"
      }), " и ", jsx(_components.code, {
        children: "link_section"
      }), " нужно писать как ", jsx(_components.code, {
        children: "#[unsafe(...)]"
      }), ". Смысл — в\\r\\nаудитируемости: сигнатура больше не означает, что всему телу доверяют."]
    }), "\\n", jsxs(_components.p, {
      children: [jsxs(_components.strong, {
        children: ["Ссылки на ", jsx(_components.code, {
          children: "static mut"
        }), " запрещены."]
      }), " ", jsx(_components.code, {
        children: "static_mut_refs"
      }), " становится ", jsx(_components.code, {
        children: "deny"
      }), ", потому что взять ", jsx(_components.code, {
        children: "&X"
      }), " на\\r\\n", jsx(_components.code, {
        children: "static mut"
      }), " — это мгновенное неопределённое поведение, даже если значение никогда не читают.\\r\\nИспользуйте подходящую абстракцию:"]
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "sync"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "atomic"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "AtomicU64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Ordering"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "};"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "sync"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Mutex"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "OnceLock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "};"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "collections"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "VecDeque"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ";"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Config"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ";"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "static"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " REQUESTS"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " AtomicU64"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " AtomicU64"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "new"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "static"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " QUEUE"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Mutex"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "VecDeque"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "String"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">> "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Mutex"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "new"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "VecDeque"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "new"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "());"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "static"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " CONFIG"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " OnceLock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Config"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "> "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " OnceLock"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "new"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "();"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " record"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "    REQUESTS"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "fetch_add"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "1"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Ordering"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Relaxed"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Для FFI отдавайте сырые указатели вместо ссылок — ", jsx(_components.code, {
        children: "&raw const STATE"
      }), " / ", jsx(_components.code, {
        children: "&raw mut STATE"
      }), " — и\\r\\nпревращайте в ссылку только в самой узкой возможной точке."]
    }), "\\n", jsxs(_components.p, {
      children: [jsxs(_components.strong, {
        children: [jsx(_components.code, {
          children: "std::env::set_var"
        }), " и ", jsx(_components.code, {
          children: "remove_var"
        }), " в 2024 — unsafe."]
      }), " На некоторых платформах изменять окружение\\r\\nнепотокобезопасно. Компилятор это не проверит, поэтому обязательство переходит к вам: вызывайте их\\r\\nдо запуска потоков или, лучше, передавайте конфигурацию явно."]
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " set_mode"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // SAFETY: single-threaded at this point; no other thread can read the environment."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    unsafe"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "env"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "set_var"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"NIGHTFALL_MODE\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"release\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") };"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            })
          })]
        })
      })
    }), "\\n", jsx(_components.h2, {
      id: "мелкие-переименования-и-резервирования",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#мелкие-переименования-и-резервирования",
        children: "Мелкие переименования и резервирования"
      })
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "gen"
          }), " зарезервирован."]
        }), " Функцию, модуль или переменную с именем ", jsx(_components.code, {
          children: "gen"
        }), " нужно писать как ", jsx(_components.code, {
          children: "r#gen"
        }), ".\\r\\nЛинт (", jsx(_components.code, {
          children: "keyword_idents_2024"
        }), ") переписывает места вызова автоматически."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Строки с guard зарезервированы."
        }), " ", jsx(_components.code, {
          children: "#\\"text\\"#"
        }), " без префикса и любая серия из двух и более ", jsx(_components.code, {
          children: "#"
        }), " —\\r\\nтеперь зарезервированные токены. Вставьте пробел или используйте ", jsx(_components.code, {
          children: "r#\\"text\\"#"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Отсутствующий спецификатор фрагмента макроса — ошибка."
        }), " ", jsx(_components.code, {
          children: "($x:)"
        }), " был предупреждением; теперь\\r\\nдолжно быть ", jsx(_components.code, {
          children: "($x:expr)"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "expr"
          }), " совпадает с большим."]
        }), " ", jsx(_components.code, {
          children: "$x:expr"
        }), " теперь совпадает с выражениями ", jsx(_components.code, {
          children: "const { .. }"
        }), " и ", jsx(_components.code, {
          children: "_"
        }), ".\\r\\n", jsx(_components.code, {
          children: "expr_2021"
        }), " существует для макросов, чей порядок правил зависит от старого поведения."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "Box<[T]>::into_iter()"
          }), " отдаёт ", jsx(_components.code, {
            children: "T"
          }), "."]
        }), " Раньше он авто-разыменовывался в ", jsx(_components.code, {
          children: "&[T]"
        }), " и отдавал ", jsx(_components.code, {
          children: "&T"
        }), ".\\r\\nИспользуйте ", jsx(_components.code, {
          children: ".iter()"
        }), ", чтобы сохранить ссылки."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Prelude получает ", jsx(_components.code, {
            children: "Future"
          }), " и ", jsx(_components.code, {
            children: "IntoFuture"
          }), "."]
        }), " Влияет только на крейты со своими методами\\r\\n", jsx(_components.code, {
          children: "poll"
        }), "/", jsx(_components.code, {
          children: "into_future"
        }), " в области видимости; квалифицируйте вызов."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Ключи Cargo пишутся одним способом:"
        }), " ", jsx(_components.code, {
          children: "[project]"
        }), " → ", jsx(_components.code, {
          children: "[package]"
        }), ", ", jsx(_components.code, {
          children: "dev_dependencies"
        }), " →\\r\\n", jsx(_components.code, {
          children: "dev-dependencies"
        }), ", ", jsx(_components.code, {
          children: "build_dependencies"
        }), " → ", jsx(_components.code, {
          children: "build-dependencies"
        }), ", ", jsx(_components.code, {
          children: "default_features"
        }), " →\\r\\n", jsx(_components.code, {
          children: "default-features"
        }), ", ", jsx(_components.code, {
          children: "crate_type"
        }), " → ", jsx(_components.code, {
          children: "crate-type"
        }), ", ", jsx(_components.code, {
          children: "proc_macro"
        }), " → ", jsx(_components.code, {
          children: "proc-macro"
        }), ". Наследование\\r\\n", jsx(_components.code, {
          children: "default-features"
        }), " в workspace подчиняется тому же правилу."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Цепочки ", jsx(_components.code, {
            children: "let"
          }), " доступны"]
        }), " (", jsx(_components.code, {
          children: "if let Some(a) = x && let Some(b) = y"
        }), "), их включает новая область\\r\\nвидимости ", jsx(_components.code, {
          children: "if let"
        }), "."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "симптом--причина",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#симптом--причина",
        children: "Симптом → причина"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Что вы видите"
          }), jsx(_components.th, {
            children: "Причина"
          }), jsx(_components.th, {
            children: "Исправление"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Deadlock исчез, или guard теперь уничтожается раньше"
          }), jsxs(_components.td, {
            children: ["rescoping ", jsx(_components.code, {
              children: "if let"
            })]
          }), jsxs(_components.td, {
            children: ["оставить как есть или переписать в ", jsx(_components.code, {
              children: "match"
            }), ", чтобы вернуть длинное время жизни"]
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "E0597"
            }), "/", jsx(_components.code, {
              children: "E0716"
            }), " на блоке, который раньше компилировался"]
          }), jsx(_components.td, {
            children: "сужение временных значений хвостового выражения"
          }), jsx(_components.td, {
            children: "привязать выражение к локальной переменной"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: ["Ошибка времени жизни у функции, возвращающей ", jsx(_components.code, {
              children: "impl Trait"
            })]
          }), jsx(_components.td, {
            children: "неявный захват времени жизни"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "+ use<>"
            }), " или перестать заимствовать вход"]
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: ["\\"binding modifiers may only be written when the default binding mode is ", jsx(_components.code, {
              children: "move"
            }), "\\""]
          }), jsx(_components.td, {
            children: "смешанная эргономика"
          }), jsx(_components.td, {
            children: "сделать шаблон полностью явным"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: ["\\"extern blocks must be marked ", jsx(_components.code, {
              children: "unsafe"
            }), "\\""]
          }), jsx(_components.td, {
            children: "unsafe extern"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "unsafe extern \\"C\\" { .. }"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: ["attribute required to be inside ", jsx(_components.code, {
              children: "unsafe(..)"
            })]
          }), jsx(_components.td, {
            children: "unsafe-атрибуты"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "#[unsafe(no_mangle)]"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "static_mut_refs"
            }), " denied"]
          }), jsxs(_components.td, {
            children: ["ссылка на ", jsx(_components.code, {
              children: "static mut"
            })]
          }), jsxs(_components.td, {
            children: ["атомики, ", jsx(_components.code, {
              children: "Mutex"
            }), ", ", jsx(_components.code, {
              children: "OnceLock"
            }), " или ", jsx(_components.code, {
              children: "&raw"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "set_var"
            }), " требует ", jsx(_components.code, {
              children: "unsafe"
            })]
          }), jsx(_components.td, {
            children: "изменение std в 2024"
          }), jsx(_components.td, {
            children: "доказать однопоточность или перестать менять env"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "expected identifier, found keyword gen"
            })
          }), jsx(_components.td, {
            children: "зарезервированное ключевое слово"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "r#gen"
            })
          })]
        })]
      })]
    }), "\\n", jsx(_components.h2, {
      id: "чек-лист-перед-тем-как-выпускать-подъём",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#чек-лист-перед-тем-как-выпускать-подъём",
        children: "Чек-лист перед тем, как выпускать подъём"
      })
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsx(_components.li, {
        children: "Редакции задаются по крейтам: мигрируйте листья первыми, затем корень workspace, отдельным\\r\\nкоммитом на шаг."
      }), "\\n", jsxs(_components.li, {
        children: ["Doc-тесты ", jsx(_components.code, {
          children: "cargo fix"
        }), " не трогает. Запустите ", jsx(_components.code, {
          children: "cargo test"
        }), " и поправьте примеры руками."]
      }), "\\n", jsx(_components.li, {
        children: "Build-скрипты и proc-макросы генерируют исходник: проверьте сгенерированный код на новые\\r\\nправила."
      }), "\\n", jsxs(_components.li, {
        children: ["Поищите по ", jsx(_components.code, {
          children: "static mut"
        }), ", ", jsx(_components.code, {
          children: "no_mangle"
        }), ", ", jsx(_components.code, {
          children: "extern \\"C\\" {"
        }), " и ", jsx(_components.code, {
          children: "env::set_var"
        }), " — это весь список миграции\\r\\nunsafe, и он короткий."]
      }), "\\n", jsxs(_components.li, {
        children: ["Держите ", jsx(_components.code, {
          children: "rust-version"
        }), " честным и дайте resolver 3 его обеспечить; добавьте CI-задачу на эту\\r\\nточную версию."]
      }), "\\n", jsxs(_components.li, {
        children: ["Не добавляйте ", jsx(_components.code, {
          children: "use<>"
        }), " там, где время жизни действительно нужно; избыточный захват безопасен,\\r\\nнедозахват — API-обещание, которое вы не сможете выполнить."]
      }), "\\n"]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsx(_components.li, {
          children: "Редакция — это семантика на уровне крейта, а не тулчейн; крейты разных редакций линкуются\\r\\nнормально."
        }), "\\n", jsxs(_components.li, {
          children: ["Сначала ", jsx(_components.code, {
            children: "cargo fix --edition"
          }), " на старой редакции; он сохраняет поведение, поэтому проверяйте его\\r\\nпереписывания ", jsx(_components.code, {
            children: "if let"
          }), " → ", jsx(_components.code, {
            children: "match"
          }), ", а не принимайте вслепую."]
        }), "\\n", jsxs(_components.li, {
          children: ["Временные значения теперь уничтожаются в порядке чтения: scrutinee ", jsx(_components.code, {
            children: "if let"
          }), " до ", jsx(_components.code, {
            children: "else"
          }), ", хвостовые\\r\\nвыражения до локальных. Большинство «новых ошибок компиляции» этой редакции — заимствования,\\r\\nкоторые раньше переживали свой блок."]
        }), "\\n", jsxs(_components.li, {
          children: ["Return-position ", jsx(_components.code, {
            children: "impl Trait"
          }), " захватывает каждое время жизни в области видимости; ", jsx(_components.code, {
            children: "use<>"
          }), "\\r\\nотказывается от этого, и этот выбор — часть API функции."]
        }), "\\n", jsxs(_components.li, {
          children: ["Шаблоны либо полностью явные, либо полностью эргономичные — никаких ", jsx(_components.code, {
            children: "mut"
          }), "/", jsx(_components.code, {
            children: "ref"
          }), "/", jsx(_components.code, {
            children: "&"
          }), " на\\r\\nэргономичном пути."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "unsafe"
          }), " теперь привязан к extern-блокам, четырём атрибутам, телам unsafe-fn и ссылкам на\\r\\n", jsx(_components.code, {
            children: "static mut"
          }), "; ", jsx(_components.code, {
            children: "std::env::set_var"
          }), " присоединяется к списку."]
        }), "\\n", jsxs(_components.li, {
          children: ["Cargo: ", jsx(_components.code, {
            children: "edition = \\"2024\\""
          }), " подразумевает resolver 3, который уважает ", jsx(_components.code, {
            children: "rust-version"
          }), "; старые\\r\\nнаписания ключей исчезли."]
        }), "\\n"]
      })
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? jsx(MDXLayout, {
    ...props,
    children: jsx(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
function _missingMdxReference(id, component) {
  throw new Error("Expected " + (component ? "component" : "object") + " \`" + id + "\` to be defined: you likely forgot to import, pass, or provide it.");
}

return {
  default: typeof MDXContent !== 'undefined' ? MDXContent : null,
  frontmatter: typeof frontmatter !== 'undefined' ? frontmatter : {}
};`)(s,{}),l=[{id:`что-такое-редакция`,text:`Что такое редакция`,depth:2},{id:`миграция-по-порядку`,text:`Миграция по порядку`,depth:2},{id:`области-уничтожения-теперь-совпадают-с-порядком-чтения`,text:`Области уничтожения теперь совпадают с порядком чтения`,depth:2},{id:`impl-trait-захватывает-каждое-время-жизни-в-области-видимости`,text:`impl Trait захватывает каждое время жизни в области видимости`,depth:2},{id:`шаблоны-явно-или-эргономично--но-не-вместе`,text:`Шаблоны: явно или эргономично — но не вместе`,depth:2},{id:`unsafe-должен-быть-видимым`,text:`unsafe должен быть видимым`,depth:2},{id:`мелкие-переименования-и-резервирования`,text:`Мелкие переименования и резервирования`,depth:2},{id:`симптом--причина`,text:`Симптом → причина`,depth:2},{id:`чек-лист-перед-тем-как-выпускать-подъём`,text:`Чек-лист перед тем, как выпускать подъём`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`ru`,slug:`edition-2024`,body:o,untranslated:!1})}export{f as default};