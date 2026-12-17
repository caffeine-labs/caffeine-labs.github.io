import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{ht as t}from"./routing-DRcpCK2o.js";import{i as n,n as r,r as i,t as a}from"./chapter-page-5rN9B3Ca.js";var o=e({default:()=>d,frontmatter:()=>u,headings:()=>l}),s={jsx:i,jsxs:n,Fragment:r},c=Function(`__solidJsx`,`__solidWeb`,`const Fragment = __solidJsx.Fragment;
const jsx = __solidJsx.jsx;
const jsxs = __solidJsx.jsxs;
const frontmatter = void 0;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    code: "code",
    figcaption: "figcaption",
    figure: "figure",
    h2: "h2",
    li: "li",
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
  }, {Callout, Exercise, KeyPoints, Lede, Reveal} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!Exercise) _missingMdxReference("Exercise", true);
  if (!KeyPoints) _missingMdxReference("KeyPoints", true);
  if (!Lede) _missingMdxReference("Lede", true);
  if (!Reveal) _missingMdxReference("Reveal", true);
  return jsxs(Fragment, {
    children: [jsx(Lede, {
      children: jsxs(_components.p, {
        children: ["Тесты в Rust — это обычные функции с атрибутом, скомпилированные внутри крейта и запущенные\\n", jsx(_components.code, {
          children: "cargo test"
        }), ". Не нужно настраивать отдельный тестовый фреймворк и нет рефлексии: тест — это код,\\nи та же система типов, которая проверяет вашу программу, проверяет, что у утверждений правильные\\nтипы."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "самый-маленький-полезный-тест",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#самый-маленький-полезный-тест",
        children: "Самый маленький полезный тест"
      })
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/lib.rs"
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
              children: "pub"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " normalize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "input"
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
              children: "str"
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
              children: " String"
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
                color: "#EA8B93"
              },
              children: "    input"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "split_whitespace"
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
              children: "collect"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Vec"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "_"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">>()"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "join"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\" \\""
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
              children: "to_lowercase"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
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
                color: "#D19A66"
              },
              children: "cfg"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
              children: "mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " tests {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    use"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " super"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::*"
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
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " collapses_inner_whitespace"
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
              children: "        assert_eq!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "normalize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"  night   fall \\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"night fall\\""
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
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " is_idempotent"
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
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " once"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " normalize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"Night Fall\\""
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
                color: "#61AFEF"
              },
              children: "        assert_eq!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "normalize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "once"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "once"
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
      })]
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "#[cfg(test)]"
        }), " убирает модуль из не-тестовых сборок, поэтому тесты ничего не стоят в production."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "use super::*;"
        }), " делает элементы родителя видимыми, включая приватные — тестам разрешено проверять\\nвнутренности, и это правильно."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "assert_eq!"
        }), " требует ", jsx(_components.code, {
          children: "PartialEq"
        }), " и печатает обе стороны при падении; ", jsx(_components.code, {
          children: "assert!"
        }), " — для предикатов;\\n", jsx(_components.code, {
          children: "assert_ne!"
        }), " есть для обратного случая."]
      }), "\\n"]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "#[should_panic]"
      }), " документирует контракт паники, лучше всего с ожидаемым сообщением:"]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/lib.rs"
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
              children: "pub"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " mean"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "values"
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
              children: "f64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]) "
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
              children: " {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "    assert!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "!"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "values"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "is_empty"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(), "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"mean of an empty slice\\""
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
                color: "#EA8B93"
              },
              children: "    values"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "iter"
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
              children: "sum"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "f64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "/"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " values"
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
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "as"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " f64"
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
                color: "#D19A66"
              },
              children: "cfg"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
              children: "mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " tests {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    use"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " super"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::*"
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
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "should_panic"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "expected "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"mean of an empty slice\\""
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
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " rejects_empty_input"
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
              children: "        mean"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[]);"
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
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " averages"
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
              children: "        assert!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(("
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "mean"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "1"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "2"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "3"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]) "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "-"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 2"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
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
              children: "abs"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() < "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "f64"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "EPSILON"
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
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Строка ", jsx(_components.code, {
        children: "expected"
      }), " делает реальную работу: без неё пройдёт любая паника, включая паники из опечатки\\nвнутри функции."]
    }), "\\n", jsx(_components.h2, {
      id: "тесты-возвращающие-result",
      children: jsxs(_components.a, {
        className: "heading-anchor",
        href: "#тесты-возвращающие-result",
        children: ["Тесты, возвращающие ", jsx(_components.code, {
          children: "Result"
        })]
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Для подготовительной работы, которая может завершиться ошибкой, возвращайте ", jsx(_components.code, {
        children: "Result"
      }), " и используйте\\n", jsx(_components.code, {
        children: "?"
      }), " вместо ", jsx(_components.code, {
        children: "unwrap"
      }), ":"]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/lib.rs"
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
              children: "pub"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " parse_pair"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "text"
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
              children: "str"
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
              children: " Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "i32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "i32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "num"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "ParseIntError"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "> {"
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
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "left"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "right"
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
              children: "split_once"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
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
              children: "expect"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"format\\""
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
                color: "#E5C07B"
              },
              children: "    Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "left"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "parse"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "right"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "parse"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "))"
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
                color: "#D19A66"
              },
              children: "cfg"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
              children: "mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " tests {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    use"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " super"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::*"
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
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " parses_pair"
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
                color: "#E5C07B"
              },
              children: " Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<(), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "num"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "ParseIntError"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "> {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " pair"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " parse_pair"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"3,4\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?"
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
                color: "#61AFEF"
              },
              children: "        assert_eq!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "pair"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", ("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "3"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "4"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "));"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "        Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(())"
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
      })]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "Result<(), E>"
      }), " — это вся сигнатура; ", jsx(_components.code, {
        children: "E"
      }), " должен реализовывать только ", jsx(_components.code, {
        children: "Debug"
      }), ", чтобы каркас мог его\\nнапечатать. Так вы избегаете цепочек ", jsx(_components.code, {
        children: "unwrap"
      }), ", которые скрывают, какой именно шаг упал."]
    }), "\\n", jsx(_components.h2, {
      id: "интеграционные-тесты-живут-вне-крейта",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#интеграционные-тесты-живут-вне-крейта",
        children: "Интеграционные тесты живут вне крейта"
      })
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "text",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "text",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "src/lib.rs"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "tests/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "├── roundtrip.rs"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "└── cli.rs"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Каждый файл в ", jsx(_components.code, {
        children: "tests/"
      }), " — отдельный крейт, который линкует вашу библиотеку так, как это сделал бы\\nнастоящий пользователь. Он видит только публичный API — а это ровно тот контракт, который и нужно\\nпроверять."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "tests/roundtrip.rs"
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
              children: "use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " nightfall"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{parse, render};"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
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
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " parses_and_renders"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " document"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " parse"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"# Title"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n\\\\n"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "Body\\""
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
              children: "expect"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"valid document\\""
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " html"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " render"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "document"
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
                color: "#61AFEF"
              },
              children: "    assert!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "html"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "contains"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"<h1>Title</h1>\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "));"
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
      children: ["Поскольку каждый интеграционный тест — отдельный крейт, он стартует в свежем процессе: без общего\\nсостояния и без предположений о порядке. Поэтому общие помощники кладут в ", jsx(_components.code, {
        children: "tests/common/mod.rs"
      }), "\\n(модуль, а не ", jsx(_components.code, {
        children: "common.rs"
      }), ", который Cargo собрал бы как отдельный тестовый бинарник), а каждый файл\\nтеста подключает его через ", jsx(_components.code, {
        children: "mod common;"
      }), " перед вызовом ", jsx(_components.code, {
        children: "common::fixture()"
      }), "."]
    }), "\\n", jsx(_components.h2, {
      id: "что-и-где-тестировать",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#что-и-где-тестировать",
        children: "Что и где тестировать"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Уровень"
          }), jsx(_components.th, {
            children: "Расположение"
          }), jsx(_components.th, {
            children: "Что проверяет"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Модульный"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "#[cfg(test)]"
            }), " рядом с кодом"]
          }), jsx(_components.td, {
            children: "приватные помощники, крайние случаи, инварианты"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Интеграционный"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "tests/*.rs"
            })
          }), jsx(_components.td, {
            children: "публичный API, поведение между модулями, границы файлов и сети"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Doc"
          }), jsxs(_components.td, {
            children: ["примеры в ", jsx(_components.code, {
              children: "///"
            })]
          }), jsx(_components.td, {
            children: "пример, который скопирует пользователь"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Property"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "tests/"
            }), " с ", jsx(_components.code, {
              children: "proptest"
            })]
          }), jsx(_components.td, {
            children: "инварианты на сгенерированных входах"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Бенчмарк"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "benches/"
            }), " с ", jsx(_components.code, {
              children: "criterion"
            })]
          }), jsx(_components.td, {
            children: "пропускная способность и задержка, не корректность"
          })]
        })]
      })]
    }), "\\n", jsx(_components.p, {
      children: "Разумное значение по умолчанию: один модуль модульных тестов на файл с нетривиальной логикой,\\nинтеграционные тесты на каждую публичную точку входа и doc-пример на каждую публичную функцию,\\nкоторую пользователь может использовать неверно. Процент покрытия — слабая цель; покрытие веток на\\nпутях ошибок — лучше."
    }), "\\n", jsx(_components.h2, {
      id: "тестовые-двойники-без-фреймворка-моков",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#тестовые-двойники-без-фреймворка-моков",
        children: "Тестовые двойники без фреймворка моков"
      })
    }), "\\n", jsx(_components.p, {
      children: "Шов — это трейт. Передайте зависимость как обобщённый параметр или трейт-объект и реализуйте подделку\\n— не мок, который записывает вызовы, а маленькую детерминированную замену:"
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/lib.rs"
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
              children: "time"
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
              children: "Duration"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Instant"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "};"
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
              children: "pub"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " trait"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Clock"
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
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " now"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "self"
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
              children: " Instant"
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
              children: " struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Ticker"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "C"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Clock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "> {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    clock"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " C"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ","
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    started"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Instant"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ","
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "impl"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "C"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Clock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "> "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Ticker"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "C"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "> {"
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
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " start"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "clock"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " C"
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
                color: "#D19A66"
              },
              children: " Self"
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
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " started"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " clock"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "now"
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
                color: "#D19A66"
              },
              children: "        Self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "clock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "started"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " }"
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
            children: " "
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
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " elapsed"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "self"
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
              children: " Duration"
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
                color: "#D19A66"
              },
              children: "        self"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "clock"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "now"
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
              children: "duration_since"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "started)"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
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
                color: "#D19A66"
              },
              children: "cfg"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
              children: "mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " tests {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    use"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " super"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::*"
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
              children: "    use"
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
              children: "Cell"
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
              children: "    use"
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
              children: "rc"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Rc"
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
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "derive"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Clone"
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
              children: "    struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " FakeClock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Rc"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Cell"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Instant"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">>);"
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
              children: "    impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Clock"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " for"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " FakeClock"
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
              children: "        fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " now"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "self"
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
              children: " Instant"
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
                color: "#D19A66"
              },
              children: "            self"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "get"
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
              children: "        }"
            })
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
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " elapsed_follows_the_clock"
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
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " origin"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Instant"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "now"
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
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " shared"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Rc"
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
              children: "Cell"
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
                color: "#EA8B93"
              },
              children: "origin"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "));"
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
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " ticker"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Ticker"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "start"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "FakeClock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Rc"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "clone"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "shared"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")));"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "        shared"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "set"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "origin"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Duration"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from_secs"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "5"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "));"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "        assert_eq!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "ticker"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "elapsed"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(), "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Duration"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from_secs"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "5"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "));"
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
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Тикер владеет одной ручкой, тест — другой, и обе читают одну и ту же ", jsx(_components.code, {
        children: "Cell"
      }), ". Тест управляет временем\\nточно, без сна и без нестабильности — именно ради этого и нужен шов ", jsx(_components.code, {
        children: "Clock"
      }), "."]
    }), "\\n", jsx(Callout, {
      kind: "note",
      title: "Детерминизм — это свойство тестируемости",
      children: jsxs(_components.p, {
        children: ["Время, случайность, пути файловой системы, переменные окружения и сетевой доступ — пять вещей,\\nкоторые делают тесты нестабильными. Каждая из них должна входить в программу через параметр или\\nтрейт, а не через прямой вызов глубоко внутри. Если тесту нужен ", jsx(_components.code, {
          children: "std::env::set_var"
        }), ", дизайн сам\\nподсказывает, где должен быть шов."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "property-тесты-когда-примеров-недостаточно",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#property-тесты-когда-примеров-недостаточно",
        children: "Property-тесты, когда примеров недостаточно"
      })
    }), "\\n", jsx(_components.p, {
      children: "Тесты на примерах проверяют случаи, о которых вы подумали. Property-тесты проверяют правило на\\nсгенерированных входах — и сжимают падение до минимального контрпримера."
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "tests/properties.rs"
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
              children: "use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " proptest"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "prelude"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::*"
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
                color: "#61AFEF"
              },
              children: "proptest!"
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
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " normalize_is_stable"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "input"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " in"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\".*\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " once"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " nightfall"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "normalize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "input"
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
                color: "#61AFEF"
              },
              children: "        prop_assert_eq!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "nightfall"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "normalize"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "once"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "once"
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
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "    #"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "test"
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
                color: "#D18DE6"
              },
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " split_and_join_round_trips"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "parts"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " in"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " prop"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "collection"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "vec"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"[a-z]"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "1,6"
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
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "1"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ".."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")) {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " joined"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " parts"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "join"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\" \\""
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
                color: "#61AFEF"
              },
              children: "        prop_assert_eq!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "nightfall"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "split"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "joined"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "parts"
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
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Добавьте ", jsx(_components.code, {
        children: "proptest"
      }), " в ", jsx(_components.code, {
        children: "[dev-dependencies]"
      }), "; в поставляемый бинарник он не попадёт. Используйте\\nproperty-тесты для парсеров, сериализаторов, числовых преобразований и всего, где «работает на моём\\nпримере» явно недостаточно. ", jsx(_components.code, {
        children: "cargo-fuzz"
      }), " покрывает границу недоверенного ввода, когда он вам нужен."]
    }), "\\n", jsx(_components.h2, {
      id: "запуск-тестов-как-разработчик",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#запуск-тестов-как-разработчик",
        children: "Запуск тестов как разработчик"
      })
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "console",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "console",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test                        "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# unit + integration + doc tests"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test normalize              "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# filter by name substring"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test --lib                  "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# unit tests only"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test --test roundtrip       "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# one integration file"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test -- --nocapture         "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# show stdout from passing tests"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test -- "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "--test-threads"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "1"
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    # serialise (for shared resources)"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test --release              "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# run with optimisations"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo llvm-cov --all-features     "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# line/branch coverage"
            })]
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["По умолчанию тесты идут параллельно; ", jsx(_components.code, {
        children: "--test-threads=1"
      }), " нужен для тестов, которые трогают общий порт\\nили фиксированный временный путь. ", jsx(_components.code, {
        children: "--nocapture"
      }), " — для отладки, а не для CI. ", jsx(_components.code, {
        children: "cargo nextest"
      }), " — более\\nбыстрый запускатель с лучшим выводом падений, если ваш набор вырос больше чем на пару сотен тестов."]
    }), "\\n", jsx(_components.p, {
      children: "CI должен запускать как минимум:"
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "console",
        "data-theme": "one-dark-pro",
        children: jsxs(_components.code, {
          "data-language": "console",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: [jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo fmt --check"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo clippy --all-targets --all-features -- -D warnings"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test --all-features"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "$"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " cargo test --no-default-features"
            })]
          })]
        })
      })
    }), "\\n", jsxs(Exercise, {
      title: "Проверить парсер снаружи внутрь",
      children: [jsxs(_components.p, {
        children: ["Напишите функцию ", jsx(_components.code, {
          children: "parse_range(\\"1..=5\\")"
        }), ", возвращающую ", jsx(_components.code, {
          children: "RangeInclusive<u32>"
        }), ", а затем три теста:\\nпример для ", jsx(_components.code, {
          children: "\\"3..=7\\""
        }), ", тест ", jsx(_components.code, {
          children: "should_panic"
        }), " для ", jsx(_components.code, {
          children: "\\"5..=1\\""
        }), " и property-тест (или ручной цикл по 200\\nсгенерированным диапазонам), который проверяет, что каждое значение в результате лежит внутри\\nдиапазона. Примеры положите в ", jsx(_components.code, {
          children: "src/lib.rs"
        }), ", а property-тест — в ", jsx(_components.code, {
          children: "tests/"
        }), "."]
      }), jsxs(Reveal, {
        children: [jsxs(_components.figure, {
          "data-rehype-pretty-code-figure": "",
          children: [jsx(_components.figcaption, {
            "data-rehype-pretty-code-title": "",
            "data-language": "rust",
            "data-theme": "one-dark-pro",
            children: "src/lib.rs"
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
                  children: "ops"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "RangeInclusive"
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
                  children: "pub"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " fn"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " parse_range"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "text"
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
                  children: "str"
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
                  children: " RangeInclusive"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "<"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "u32"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "> {"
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
                    color: "#ABB2BF"
                  },
                  children: " ("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "left"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "right"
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
                  children: "split_once"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"..=\\""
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
                  children: "expect"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"range syntax is \`a..=b\`\\""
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
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " start"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ":"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " u32"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " left"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "trim"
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
                  children: "parse"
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
                  children: "expect"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"start is a number\\""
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
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " end"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ":"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " u32"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " right"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "trim"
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
                  children: "parse"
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
                  children: "expect"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"end is a number\\""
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
                    color: "#61AFEF"
                  },
                  children: "    assert!"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "start"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " <="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " end"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"start must not exceed end\\""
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
                    color: "#EA8B93"
                  },
                  children: "    start"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "..="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "end"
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
                    color: "#D19A66"
                  },
                  children: "cfg"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "test"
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
                  children: "mod"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: " tests {"
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: "    use"
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " super"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::*"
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
                    color: "#D19A66"
                  },
                  children: "    #"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "["
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "test"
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
                    color: "#D18DE6"
                  },
                  children: "    fn"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " parses_inclusive_range"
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
                  children: "        assert_eq!"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "parse_range"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"3..=7\\""
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "), "
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "3"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "..="
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "7"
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
                children: " "
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "    #"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "["
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "test"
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
                    color: "#D19A66"
                  },
                  children: "    #"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "["
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "should_panic"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "expected "
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "="
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: " \\"start must not exceed end\\""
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
                  children: "    fn"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " rejects_reversed_range"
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
                  children: "        parse_range"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"5..=1\\""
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
          })]
        }), jsxs(_components.figure, {
          "data-rehype-pretty-code-figure": "",
          children: [jsx(_components.figcaption, {
            "data-rehype-pretty-code-title": "",
            "data-language": "rust",
            "data-theme": "one-dark-pro",
            children: "tests/ranges.rs"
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
                    color: "#D19A66"
                  },
                  children: "test"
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
                    color: "#D18DE6"
                  },
                  children: "fn"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " generated_ranges_are_self_consistent"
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
                    color: "#D18DE6"
                  },
                  children: "    for"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " start"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " in"
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 0"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ".."
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "20_"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "u32"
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
                  children: "        for"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " end"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " in"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " start"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ".."
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "40_"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "u32"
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
                  children: "            let"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " range"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " nightfall"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "parse_range"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "&"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "format!"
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
                  children: "start"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "}"
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "..="
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "{"
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "end"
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
                  children: "));"
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "            assert_eq!"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "*"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "range"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "start"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "(), "
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "start"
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
                    color: "#61AFEF"
                  },
                  children: "            assert_eq!"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "*"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "range"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "end"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "(), "
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "end"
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
                    color: "#61AFEF"
                  },
                  children: "            assert!"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "range"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "clone"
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
                  children: "all"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "|"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "value"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "|"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: " ("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "start"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "..="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "end"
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
                  children: "contains"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "&"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "value"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ")));"
                })]
              }), "\\n", jsx(_components.span, {
                "data-line": "",
                children: jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "        }"
                })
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
          })]
        }), jsxs(_components.p, {
          children: ["Модульные тесты фиксируют счастливый путь и сообщение паники. Интеграционный тест проверяет\\nинвариант на сетке значений — бедняцкий property-тест, но здесь его достаточно. Поскольку он\\nлежит в ", jsx(_components.code, {
            children: "tests/"
          }), ", он может использовать только ", jsx(_components.code, {
            children: "parse_range"
          }), ", то есть публичный контракт."]
        })]
      })]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "#[cfg(test)] mod tests"
          }), " держит модульные тесты рядом с кодом и вне release-сборок."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "assert_eq!"
          }), " печатает обе стороны; ", jsx(_components.code, {
            children: "#[should_panic(expected = ...)]"
          }), " фиксирует сообщение."]
        }), "\\n", jsxs(_components.li, {
          children: ["Тесты могут возвращать ", jsx(_components.code, {
            children: "Result<(), E>"
          }), " и использовать ", jsx(_components.code, {
            children: "?"
          }), " для подготовки."]
        }), "\\n", jsxs(_components.li, {
          children: ["Интеграционные тесты в ", jsx(_components.code, {
            children: "tests/"
          }), " — отдельные крейты, использующие только публичный API."]
        }), "\\n", jsx(_components.li, {
          children: "Doc-примеры запускаются как тесты, поэтому не могут протухнуть."
        }), "\\n", jsx(_components.li, {
          children: "Подделывайте зависимости через трейты; избегайте прямых вызовов времени, случайности, окружения и\\nсети."
        }), "\\n", jsx(_components.li, {
          children: "Property-тесты покрывают входы, о которых вы не подумали, и сжимают падения до минимума."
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
};`)(s,{}),l=[{id:`самый-маленький-полезный-тест`,text:`Самый маленький полезный тест`,depth:2},{id:`тесты-возвращающие-result`,text:`Тесты, возвращающие Result`,depth:2},{id:`интеграционные-тесты-живут-вне-крейта`,text:`Интеграционные тесты живут вне крейта`,depth:2},{id:`что-и-где-тестировать`,text:`Что и где тестировать`,depth:2},{id:`тестовые-двойники-без-фреймворка-моков`,text:`Тестовые двойники без фреймворка моков`,depth:2},{id:`property-тесты-когда-примеров-недостаточно`,text:`Property-тесты, когда примеров недостаточно`,depth:2},{id:`запуск-тестов-как-разработчик`,text:`Запуск тестов как разработчик`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`ru`,slug:`testing`,body:o,untranslated:!1})}export{f as default};