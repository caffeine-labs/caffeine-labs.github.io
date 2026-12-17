import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{ht as t}from"./routing-DRcpCK2o.js";import{i as n,n as r,r as i,t as a}from"./chapter-page-Df2eBJ4a.js";var o=e({default:()=>d,frontmatter:()=>u,headings:()=>l}),s={jsx:i,jsxs:n,Fragment:r},c=Function(`__solidJsx`,`__solidWeb`,`const Fragment = __solidJsx.Fragment;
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
        children: "Cargo — инструмент Rust для сборки проектов, управления пакетами, запуска тестов и подготовки релизов.\\r\\nМожно годами пользоваться им, не трогая манифест. Это приложение — про оставшуюся часть: то, что\\r\\nрешает, соберётся ли рабочее пространство в CI, скомпилируется ли комбинация фич и действительно ли\\r\\nверсия воспроизводима."
      })
    }), "\\n", jsx(_components.h2, {
      id: "анатомия-манифеста",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#анатомия-манифеста",
        children: "Анатомия манифеста"
      })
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
              children: "name"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"nightfall\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "version"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"0.4.0\\""
            })]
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
              children: " \\"1.100.1\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "description"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"A guide's example crate\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "license"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"MIT OR Apache-2.0\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "publish"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " false"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[dependencies]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "serde"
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
                color: "#EA8B93"
              },
              children: "version"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"1\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " features"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"derive\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " default-features"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " false"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " }"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "tokio"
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
                color: "#EA8B93"
              },
              children: "version"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"1\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " features"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"rt-multi-thread\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"macros\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "] }"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[dev-dependencies]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "criterion"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"0.7\\""
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[target.'cfg(windows)'.dependencies]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "windows-sys"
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
                color: "#EA8B93"
              },
              children: "version"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"0.61\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " features"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"Win32_Foundation\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "] }"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[features]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "default"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"json\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "json"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"serde\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "experimental"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " []"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[profile.release]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "lto"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"thin\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "codegen-units"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 1"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "panic"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"abort\\""
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[lints.rust]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "unsafe_code"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"deny\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "missing_docs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"warn\\""
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[lints.clippy]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "pedantic"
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
                color: "#EA8B93"
              },
              children: "level"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"warn\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " priority"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " -1"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " }"
            })]
          })]
        })
      })]
    }), "\\n", jsx(_components.p, {
      children: "Факты, которые определяют поведение:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "edition"
        }), " задаёт семантику языка. Это не версия тулчейна; ", jsx(_components.code, {
          children: "rust-version"
        }), " — минимальный компилятор\\r\\nи то, что ", jsx(_components.code, {
          children: "cargo"
        }), " использует для MSRV-aware разрешения зависимостей."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "default-features = false"
        }), " — способ держать деревья зависимостей маленькими. ", jsx(_components.em, {
          children: "Объединение"
        }), " фич по\\r\\nграфу означает, что чей-то запрос фичи снова включит вашу — поэтому фичи должны быть аддитивными и\\r\\nникогда не менять поведение несовместимым образом."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "publish = false"
        }), " защищает от случайного релиза внутреннего крейта."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "[lints]"
        }), " перенёс настройку линтов из атрибутов ", jsx(_components.code, {
          children: ".rs"
        }), " в манифест (1.74+); рабочие пространства\\r\\nмогут определить её один раз и наследовать."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "зависимости-с-намерением",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#зависимости-с-намерением",
        children: "Зависимости с намерением"
      })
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
              children: "[dependencies]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "local"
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
                color: "#EA8B93"
              },
              children: "path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"../local\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " }"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "forked"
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
                color: "#EA8B93"
              },
              children: "git"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"https://github.com/example/fork\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " rev"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"6c1f1d2\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " }"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "local-utils"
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
                color: "#EA8B93"
              },
              children: "workspace"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " true"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " }"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "version"
        }), " — для crates.io, ", jsx(_components.code, {
          children: "path"
        }), " — для локального, ", jsx(_components.code, {
          children: "git"
        }), " — для форков — и ", jsx(_components.code, {
          children: "rev"
        }), " (коммит), а не\\r\\n", jsx(_components.code, {
          children: "branch"
        }), ", потому что ветки двигаются, а сборки — нет."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "workspace = true"
        }), " наследует из ", jsx(_components.code, {
          children: "[workspace.dependencies]"
        }), "; так монорепозиторий держит одну\\r\\nверсию ", jsx(_components.code, {
          children: "serde"
        }), " и один набор фич."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo tree -d"
        }), " находит дубли версий; ", jsx(_components.code, {
          children: "cargo update -p serde --precise 1.0.210"
        }), " закрепляет один\\r\\nкрейт, не трогая остальные."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "Cargo.lock"
        }), " принадлежит приложениям (коммитьте его), а в библиотеках — только для\\r\\nвоспроизводимости CI; потребители с crates.io ваш lockfile игнорируют."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo vendor"
        }), " + ", jsx(_components.code, {
          children: ".cargo/config.toml"
        }), " (", jsx(_components.code, {
          children: "[source.crates-io] replace-with = \\"vendored-sources\\""
        }), ")\\r\\nделает возможной сборку без сети; ", jsx(_components.code, {
          children: "--offline"
        }), " быстро падает, когда зависимости не хватает."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "рабочие-пространства",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#рабочие-пространства",
        children: "Рабочие пространства"
      })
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
              children: "[workspace]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "resolver"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"3\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "members"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"crates/*\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"tools/cli\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[workspace.package]"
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
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "license"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"MIT OR Apache-2.0\\""
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[workspace.dependencies]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "serde"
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
                color: "#EA8B93"
              },
              children: "version"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"1\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " features"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"derive\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "] }"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Участники наследуют через ", jsx(_components.code, {
        children: "edition.workspace = true"
      }), " и ", jsx(_components.code, {
        children: "serde.workspace = true"
      }), ". Один lockfile, один\\r\\nкаталог ", jsx(_components.code, {
        children: "target/"
      }), ", один ", jsx(_components.code, {
        children: "cargo test --workspace"
      }), ". ", jsx(_components.code, {
        children: "resolver = \\"3\\""
      }), " — это resolver редакции 2024: он\\r\\nуважает ", jsx(_components.code, {
        children: "rust-version"
      }), " при выборе версий, что не даёт обновлению зависимости тихо поднять ваш MSRV."]
    }), "\\n", jsx(_components.p, {
      children: "Полезные команды для workspace:"
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Команда"
          }), jsx(_components.th, {
            children: "На какой вопрос отвечает"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo metadata --format-version 1"
            })
          }), jsx(_components.td, {
            children: "точный граф, пути, таргеты, фичи"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo tree -e features -i serde"
            })
          }), jsx(_components.td, {
            children: "кто и зачем включил какую фичу"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo test -p nightfall --all-features"
            })
          }), jsx(_components.td, {
            children: "один участник, все фичи"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo build --workspace --all-targets"
            })
          }), jsx(_components.td, {
            children: "все участники, включая бенчмарки и тесты"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo publish --dry-run -p nightfall"
            })
          }), jsx(_components.td, {
            children: "что реально будет загружено"
          })]
        })]
      })]
    }), "\\n", jsx(_components.h2, {
      id: "build-скрипты-переменные-окружения-и-cfg",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#build-скрипты-переменные-окружения-и-cfg",
        children: "Build-скрипты, переменные окружения и cfg"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "build.rs"
      }), " запускается до компиляции крейта. Он должен быть быстрым, детерминированным и обязан\\r\\nпечатать строки ", jsx(_components.code, {
        children: "cargo:rerun-if-changed=…"
      }), ", иначе Cargo будет запускать его на каждой сборке."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "build.rs"
      }), jsx(_components.pre, {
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
              children: " main"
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
              children: "\\"cargo:rustc-env=BUILD_PROFILE="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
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
              children: "var"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"PROFILE\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "unwrap_or_default"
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
              children: "\\"cargo:rerun-if-changed=proto/schema.proto\\""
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
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Тогда ", jsx(_components.code, {
        children: "env!(\\"BUILD_PROFILE\\")"
      }), " — константа времени компиляции. Предпочитайте ", jsx(_components.code, {
        children: "cfg!(...)"
      }), " для решений\\r\\nо таргете и ", jsx(_components.code, {
        children: "option_env!"
      }), " для необязательных значений; оба проверяются на этапе компиляции, поэтому\\r\\nопечатка — это ошибка, а не ", jsx(_components.code, {
        children: "None"
      }), " в рантайме."]
    }), "\\n", jsx(_components.h2, {
      id: "тесты-и-ворота-качества",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#тесты-и-ворота-качества",
        children: "Тесты и ворота качества"
      })
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo test"
        }), " запускает модульные, интеграционные (", jsx(_components.code, {
          children: "tests/"
        }), ") и doc-тесты. Doc-тесты — лучшая\\r\\nпроверка документации, которая у вас есть — держите примеры запускаемыми."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo nextest run"
        }), " — более быстрый запускатель с отдельным процессом на тест; используйте его в\\r\\nCI, когда перерастёте стандартный harness."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo test --release"
        }), " — для тестов, чувствительных к таймингу; ", jsx(_components.code, {
          children: "cargo test --all-features"
        }), " — чтобы\\r\\nпоймать комбинации фич."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo fmt --check"
        }), ", ", jsx(_components.code, {
          children: "cargo clippy -- -D warnings"
        }), ", ", jsx(_components.code, {
          children: "cargo deny check"
        }), " (лицензии, advisories,\\r\\nдубли версий) — стандартные ворота CI."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo miri test"
        }), " — для крейтов, содержащих ", jsx(_components.code, {
          children: "unsafe"
        }), "."]
      }), "\\n"]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "Профили — это не переносимые гарантии",
      children: jsxs(_components.p, {
        children: ["Флаги release вроде ", jsx(_components.code, {
          children: "lto"
        }), ", ", jsx(_components.code, {
          children: "codegen-units"
        }), " и ", jsx(_components.code, {
          children: "panic = \\"abort\\""
        }), " меняют производительность и размер\\r\\nбинарника, а ", jsx(_components.code, {
          children: "panic = \\"abort\\""
        }), " убирает раскрутку стека — зависимость, которая полагается на\\r\\n", jsx(_components.code, {
          children: "catch_unwind"
        }), ", сломается. Ставьте агрессивные профили в бинарниках, держите библиотеки\\r\\nконсервативными и измеряйте вместо предположений."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "чек-лист-публикации",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#чек-лист-публикации",
        children: "Чек-лист публикации"
      })
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo package --list"
        }), " показывает ровно то, что уедет; ", jsx(_components.code, {
          children: "include"
        }), "/", jsx(_components.code, {
          children: "exclude"
        }), " это подрезают."]
      }), "\\n", jsx(_components.li, {
        children: "Подъём версии следует semver; новый обязательный метод трейта — ломающие изменение, если у него\\r\\nнет реализации по умолчанию."
      }), "\\n", jsxs(_components.li, {
        children: ["Поля ", jsx(_components.code, {
          children: "README"
        }), ", ", jsx(_components.code, {
          children: "license"
        }), ", ", jsx(_components.code, {
          children: "repository"
        }), ", ", jsx(_components.code, {
          children: "documentation"
        }), " заполнены — docs.rs их отрисует."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo publish --dry-run"
        }), ", затем ", jsx(_components.code, {
          children: "cargo publish"
        }), ". Yank существует; «распубликовать» — нет."]
      }), "\\n", jsx(_components.li, {
        children: "Поставьте тег релиза в git и держите changelog рядом с кодом."
      }), "\\n"]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "edition"
          }), " — семантика языка, ", jsx(_components.code, {
            children: "rust-version"
          }), " — MSRV; resolver 3 его уважает."]
        }), "\\n", jsxs(_components.li, {
          children: ["Фичи должны быть аддитивными; ", jsx(_components.code, {
            children: "default-features = false"
          }), " держит деревья маленькими;\\r\\n", jsx(_components.code, {
            children: "cargo tree -e features"
          }), " объясняет, кто что включил."]
        }), "\\n", jsxs(_components.li, {
          children: ["Закрепляйте git-зависимости по ", jsx(_components.code, {
            children: "rev"
          }), "; коммитьте ", jsx(_components.code, {
            children: "Cargo.lock"
          }), " для приложений."]
        }), "\\n", jsx(_components.li, {
          children: "Workspace делит один lockfile, одну версию на зависимость и одну конфигурацию линтов."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "build.rs"
          }), " должен быть детерминированным и знать, когда его перезапускать."]
        }), "\\n", jsxs(_components.li, {
          children: ["Ворота CI: fmt, clippy ", jsx(_components.code, {
            children: "-D warnings"
          }), ", тесты с ", jsx(_components.code, {
            children: "--all-features"
          }), ", ", jsx(_components.code, {
            children: "cargo deny"
          }), ", Miri для ", jsx(_components.code, {
            children: "unsafe"
          }), "."]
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
};`)(s,{}),l=[{id:`анатомия-манифеста`,text:`Анатомия манифеста`,depth:2},{id:`зависимости-с-намерением`,text:`Зависимости с намерением`,depth:2},{id:`рабочие-пространства`,text:`Рабочие пространства`,depth:2},{id:`build-скрипты-переменные-окружения-и-cfg`,text:`Build-скрипты, переменные окружения и cfg`,depth:2},{id:`тесты-и-ворота-качества`,text:`Тесты и ворота качества`,depth:2},{id:`чек-лист-публикации`,text:`Чек-лист публикации`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`ru`,slug:`cargo-field-guide`,body:o,untranslated:!1})}export{f as default};