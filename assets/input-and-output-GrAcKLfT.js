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
  }, {Exercise, KeyPoints, Lede, Reveal} = _components;
  if (!Exercise) _missingMdxReference("Exercise", true);
  if (!KeyPoints) _missingMdxReference("KeyPoints", true);
  if (!Lede) _missingMdxReference("Lede", true);
  if (!Reveal) _missingMdxReference("Reveal", true);
  return jsxs(Fragment, {
    children: [jsx(Lede, {
      children: jsxs(_components.p, {
        children: ["Программы взаимодействуют с внешним миром: читают и записывают данные в файлы, каталоги, терминалы,\\r\\nканалы. Ответ Rust — четыре трейта, ", jsx(_components.code, {
          children: "Read"
        }), ", ", jsx(_components.code, {
          children: "Write"
        }), ", ", jsx(_components.code, {
          children: "BufRead"
        }), ", ", jsx(_components.code, {
          children: "Seek"
        }), ", и один тип ошибки, который\\r\\nвсе уже умеют обрабатывать. API маленький; ловушки — буферизация, частичные записи и обращение с\\r\\nпутями как со строками."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "ioresult-и-виды-ошибок",
      children: jsxs(_components.a, {
        className: "heading-anchor",
        href: "#ioresult-и-виды-ошибок",
        children: [jsx(_components.code, {
          children: "io::Result"
        }), " и виды ошибок"]
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "std::io::Result<T>"
      }), " — это ", jsx(_components.code, {
        children: "Result<T, std::io::Error>"
      }), ". Ошибка несёт ", jsx(_components.code, {
        children: "kind()"
      }), ", по которому можно\\r\\nветвиться без разбора сообщений, а также ошибку ОС, когда она есть."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "File"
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
              children: "io"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "ErrorKind"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Read"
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
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " read_config"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "path"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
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
              children: "> {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    match"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "open"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "path"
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
                color: "#E5C07B"
              },
              children: "        Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " file"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=>"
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
                color: "#D18DE6"
              },
              children: " mut"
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
                color: "#E5C07B"
              },
              children: " String"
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "            file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "read_to_string"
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
                color: "#D18DE6"
              },
              children: "mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " text"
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
                color: "#E5C07B"
              },
              children: "            Ok"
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
                color: "#ABB2BF"
              },
              children: ")"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "        }"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "        Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "if"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " error"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "kind"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " ErrorKind"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "NotFound"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " =>"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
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
              children: "new"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()),"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "        Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=>"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "),"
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "read_config"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"config.toml\\""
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
              children: "map"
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
              children: "text"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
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
              children: "()));"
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "read_config"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"definitely-missing.toml\\""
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
      children: [jsx(_components.code, {
        children: "ErrorKind"
      }), " — неисчерпываемое перечисление, поэтому ", jsx(_components.code, {
        children: "match"
      }), " по нему требует ветки ", jsx(_components.code, {
        children: "_"
      }), ". Виды, которые\\r\\nстоит знать: ", jsx(_components.code, {
        children: "NotFound"
      }), ", ", jsx(_components.code, {
        children: "PermissionDenied"
      }), ", ", jsx(_components.code, {
        children: "AlreadyExists"
      }), ", ", jsx(_components.code, {
        children: "InvalidInput"
      }), ", ", jsx(_components.code, {
        children: "InvalidData"
      }), " (плохой\\r\\nUTF-8, повреждённый формат), ", jsx(_components.code, {
        children: "UnexpectedEof"
      }), ", ", jsx(_components.code, {
        children: "Interrupted"
      }), " (повторить), ", jsx(_components.code, {
        children: "BrokenPipe"
      }), " (читатель\\r\\nушёл), ", jsx(_components.code, {
        children: "WouldBlock"
      }), " (неблокирующий ввод-вывод). ", jsx(_components.code, {
        children: "error.raw_os_error()"
      }), " даёт номер платформы, когда\\r\\nнужны детали на уровне errno."]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "?"
      }), " работает в ", jsx(_components.code, {
        children: "main"
      }), ", когда он возвращает ", jsx(_components.code, {
        children: "Result"
      }), ":"]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
                color: "#ABB2BF"
              },
              children: "fs;"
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
                color: "#ABB2BF"
              },
              children: "io;"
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
              children: " main"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<()> {"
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
              children: " count"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "read_to_string"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"Cargo.toml\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "lines"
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
              children: "count"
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
              children: "count"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " lines\\""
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
              children: "(())"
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
      children: ["При отсутствующем файле это напечатает ", jsx(_components.code, {
        children: "Error: Os { code: 2, kind: NotFound, ... }"
      }), " — приемлемо для\\r\\nутилиты, но не для программы, которую видит пользователь. Преобразуйте ошибку в свой тип на границе\\r\\n(глава 13)."]
    }), "\\n", jsx(_components.h2, {
      id: "read-байты-текст-и-правило-повтора",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#read-байты-текст-и-правило-повтора",
        children: "Read: байты, текст и правило повтора"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "read_to_string"
      }), " — короткий путь, когда вся нагрузка маленькая и должна быть UTF-8. Для всего\\r\\nостального читайте в буфер и обрабатывайте три случая: прочитаны байты, конец файла (", jsx(_components.code, {
        children: "Ok(0)"
      }), ") и\\r\\n", jsx(_components.code, {
        children: "Interrupted"
      }), "."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "File"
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
              children: "io"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "ErrorKind"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Read"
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
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " read_all"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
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
                color: "#E5C07B"
              },
              children: "u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">> {"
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " data"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Vec"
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " chunk"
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
                color: "#D19A66"
              },
              children: "0_"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "; "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "8"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 1024"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "];"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    loop"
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
              children: "        match"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " file"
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
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " chunk"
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
                color: "#E5C07B"
              },
              children: "            Ok"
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
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=>"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " return"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "data"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "),"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "            Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "count"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=>"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " data"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "extend_from_slice"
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
              children: "chunk"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ".."
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "count"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]),"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "            Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "if"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " error"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "kind"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " ErrorKind"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Interrupted"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " =>"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " continue"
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
                color: "#E5C07B"
              },
              children: "            Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=>"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " return"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "),"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "open"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"Cargo.toml\\""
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
              children: "\\"project file\\""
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "read_all"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "file"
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
              children: "map"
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
              children: "data"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " data"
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
              children: "()));"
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
      children: [jsx(_components.code, {
        children: "read_to_end"
      }), " делает ровно этот цикл за вас, включая повтор при ", jsx(_components.code, {
        children: "Interrupted"
      }), ". До ручного цикла\\r\\nдоходите только тогда, когда стримите данные в парсер, а не собираете всё целиком."]
    }), "\\n", jsx(_components.p, {
      children: "Декодирование текста — отдельный шаг, и оно может провалиться:"
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: " decode"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "data"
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
                color: "#D18DE6"
              },
              children: "    match"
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
              children: "str"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from_utf8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "data"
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
                color: "#E5C07B"
              },
              children: "        Ok"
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
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=>"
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
              children: "to_string"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(),"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "        Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=>"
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
              children: "            println!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"valid up to byte "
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
                color: "#EA8B93"
              },
              children: "error"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "valid_up_to"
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
                color: "#E5C07B"
              },
              children: "            String"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from_utf8_lossy"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "data"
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
              children: "into_owned"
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
              children: "\\""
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
                color: "#61AFEF"
              },
              children: "decode"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "b\\"nightfall\\""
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
                color: "#61AFEF"
              },
              children: "decode"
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
              children: "0x6e"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0xff"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0x21"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]));"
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
      children: [jsx(_components.code, {
        children: "read_to_string"
      }), " на файле, который не является UTF-8, вернёт ", jsx(_components.code, {
        children: "InvalidData"
      }), ", а не символ замены.\\r\\nИспользуйте ", jsx(_components.code, {
        children: "read_to_end"
      }), " + ", jsx(_components.code, {
        children: "from_utf8_lossy"
      }), ", когда вход может быть старыми байтами."]
    }), "\\n", jsx(_components.h2, {
      id: "буферизация-разница-между-работает-и-медленно",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#буферизация-разница-между-работает-и-медленно",
        children: "Буферизация: разница между «работает» и «медленно»"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Сырая запись в ", jsx(_components.code, {
        children: "File"
      }), " — это системный вызов. Один системный вызов на строку вывода в десятки раз\\r\\nмедленнее, чем один вызов на блок в 8 КиБ, поэтому ", jsx(_components.code, {
        children: "std"
      }), " поставляет ", jsx(_components.code, {
        children: "BufReader"
      }), " и ", jsx(_components.code, {
        children: "BufWriter"
      }), "."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "File"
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
              children: "io"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "BufRead"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "BufReader"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "BufWriter"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Write"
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
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " copy_upper"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "source"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "destination"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "usize"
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
                color: "#EA8B93"
              },
              children: " reader"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " BufReader"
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
              children: "source"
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " writer"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " BufWriter"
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
              children: "destination"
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " written"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 0"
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
              children: "    for"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " in"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " reader"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "lines"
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
              children: " line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "; "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// \`lines\` strips the terminator and validates UTF-8"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "        written"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " writer"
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
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "to_uppercase"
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
              children: "as_bytes"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "())"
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
                color: "#EA8B93"
              },
              children: "        written"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " writer"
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
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "b\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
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
                color: "#EA8B93"
              },
              children: "    writer"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "flush"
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
              children: "; "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// BufWriter drops silently; flush surfaces the last error"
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
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "written"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " source"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "open"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"Cargo.toml\\""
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
              children: "\\"source\\""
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
              children: " destination"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "create"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"cargo.upper.toml\\""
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
              children: "\\"destination\\""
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "copy_upper"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "source"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "destination"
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
    }), "\\n", jsx(_components.p, {
      children: "Из этого примера следуют три правила:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Буферы нужно сбрасывать."
        }), " ", jsx(_components.code, {
          children: "Drop"
        }), " у ", jsx(_components.code, {
          children: "BufWriter"
        }), " не может сообщить об ошибке, поэтому неудачная\\r\\nпоследняя запись исчезает. Вызывайте ", jsx(_components.code, {
          children: "flush()"
        }), " и обрабатывайте его."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "write"
          }), " может записать меньше, чем вы просили."]
        }), " Он возвращает, сколько байт принято. ", jsx(_components.code, {
          children: "write_all"
        }), "\\r\\nкрутится в цикле до конца — это то, что нужно для файлов и сокетов."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "lines()"
          }), " выделяет ", jsx(_components.code, {
            children: "String"
          }), " на каждую строку."]
        }), " Для горячего разбора используйте ", jsx(_components.code, {
          children: "read_line"
        }), " в\\r\\nпереиспользуемый буфер или ", jsx(_components.code, {
          children: "read_until(b'\\\\n', &mut buf)"
        }), "."]
      }), "\\n"]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "io"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "BufRead"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "BufReader"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Cursor"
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
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " count_words"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "usize"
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " reader"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " BufReader"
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
              children: "Cursor"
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
              children: "text"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " String"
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " words"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 0"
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
              children: "    loop"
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
              children: "        line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "clear"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(); "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// reuse the allocation"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        if"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " reader"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "read_line"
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
                color: "#D18DE6"
              },
              children: "mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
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
                color: "#56B6C2"
              },
              children: " =="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 0"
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
              children: "            return"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "words"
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
              children: "        }"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "        words"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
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
              children: "count"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "();"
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "count_words"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"night falls"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "over the city"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n"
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
        children: "Cursor<Vec<u8>>"
      }), " и ", jsx(_components.code, {
        children: "Cursor<&[u8]>"
      }), " реализуют ", jsx(_components.code, {
        children: "Read"
      }), ", ", jsx(_components.code, {
        children: "Seek"
      }), " и ", jsx(_components.code, {
        children: "BufRead"
      }), ", поэтому в тестах можно\\r\\nподсунуть буфер в памяти туда, где ожидается файл. Это самый дешёвый способ сделать код ввода-вывода\\r\\nтестируемым (глава 14)."]
    }), "\\n", jsx(_components.h2, {
      id: "файлы-режимы-открытия-дозапись-и-позиционирование",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#файлы-режимы-открытия-дозапись-и-позиционирование",
        children: "Файлы: режимы открытия, дозапись и позиционирование"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "File::create"
      }), " обрезает существующий файл. ", jsx(_components.code, {
        children: "OpenOptions"
      }), " описывает всё остальное:"]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "OpenOptions"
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
              children: "io"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Seek"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "SeekFrom"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Write"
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
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " append_and_rewind"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")> {"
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " OpenOptions"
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
              children: "create"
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
              children: "append"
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
              children: "open"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"nightfall.log\\""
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " before"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "metadata"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?."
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
                color: "#EA8B93"
              },
              children: "    file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "write_all"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "b\\"started"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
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
              children: "    // Append mode forces every write to the end; to read from the start, reopen."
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " reader"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " OpenOptions"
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
              children: "read"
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
              children: "open"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"nightfall.log\\""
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " position"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " reader"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "seek"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "SeekFrom"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Start"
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
              children: "))"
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
              children: "before"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "position"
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "append_and_rewind"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "());"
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
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Нужно"
          }), jsx(_components.th, {
            children: "Вызов"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Прочитать существующий файл"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "File::open"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Создать или обрезать"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "File::create"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Создать или сохранить содержимое"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: ".create(true).write(true)"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Добавить в конец"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: ".append(true)"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Читать и писать"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: ".read(true).write(true)"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Создать только если нет"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: ".create_new(true)"
            }), " — ошибка ", jsx(_components.code, {
              children: "AlreadyExists"
            })]
          })]
        })]
      })]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: ".create_new(true)"
      }), " — правильный примитив для lock-файлов и записи «не затирать»: он отображается на\\r\\n", jsx(_components.code, {
        children: "O_EXCL"
      }), " и атомарен."]
    }), "\\n", jsx(_components.h2, {
      id: "пути--это-не-строки",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#пути--это-не-строки",
        children: "Пути — это не строки"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "Path"
      }), " и ", jsx(_components.code, {
        children: "PathBuf"
      }), " — заимствованная и владеющая формы, как ", jsx(_components.code, {
        children: "str"
      }), " и ", jsx(_components.code, {
        children: "String"
      }), ". Они не предполагают\\r\\nUTF-8, знают о разделителях и никогда не склеиваются через ", jsx(_components.code, {
        children: "+"
      }), "."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "path"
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
              children: "Path"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "PathBuf"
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
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " report"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "path"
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
              children: "Path"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " name"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "file_name"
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
              children: "map"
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
              children: "name"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " name"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "to_string_lossy"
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
              children: "into_owned"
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " extension"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "extension"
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
              children: "and_then"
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
              children: "ext"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " ext"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "to_str"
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "parent"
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
              children: "unwrap_or"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Path"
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
                color: "#98C379"
              },
              children: "\\".\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "))"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "display"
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
              children: "to_string"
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " absolute"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " if"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "is_absolute"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() { "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"yes\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " } "
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "else"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"no\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " };"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "    format!"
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
              children: "name:?"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " {"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "extension:?"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " {"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "parent"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " absolute="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "absolute"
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
              children: ")"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " root"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " PathBuf"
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
              children: "\\"book\\""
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
              children: "\\"content\\""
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
              children: "\\"01-intro.mdx\\""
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
                color: "#61AFEF"
              },
              children: "report"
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
              children: "root"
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
                color: "#61AFEF"
              },
              children: "report"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Path"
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
                color: "#98C379"
              },
              children: "\\"C:/Nightfall/index.md\\""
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
              children: ":?"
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
                color: "#EA8B93"
              },
              children: "root"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "components"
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
              children: "count"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "());"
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
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "join"
        }), " добавляет; если аргумент абсолютный, он ", jsx(_components.em, {
          children: "заменяет"
        }), " путь. Это сделано намеренно и иногда\\r\\nудивляет."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "display()"
        }), " — для людей и с потерями; ", jsx(_components.code, {
          children: "to_str()"
        }), " возвращает ", jsx(_components.code, {
          children: "Option<&str>"
        }), " и отказывается от\\r\\nне-UTF-8."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "canonicalize()"
        }), " разрешает ", jsx(_components.code, {
          children: ".."
        }), ", симлинки и возвращает абсолютный путь — и падает, если файла не\\r\\nсуществует. Не используйте его, чтобы «почистить» путь, которого ещё может не быть; нормализуйте\\r\\nлогически."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "Path::starts_with"
        }), " сравнивает компоненты, поэтому ", jsx(_components.code, {
          children: "Path::new(\\"/src2\\").starts_with(\\"/src\\")"
        }), " — это\\r\\n", jsx(_components.code, {
          children: "false"
        }), ". Это именно та проверка, которая нужна для границ безопасности; ", jsx(_components.code, {
          children: "str::starts_with"
        }), " — нет."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "каталоги-и-метаданные",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#каталоги-и-метаданные",
        children: "Каталоги и метаданные"
      })
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
                color: "#ABB2BF"
              },
              children: "fs;"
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
                color: "#ABB2BF"
              },
              children: "io;"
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
              children: "path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Path"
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
              children: " list_markdown"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "directory"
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
              children: "Path"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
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
                color: "#E5C07B"
              },
              children: "String"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">> {"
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " found"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Vec"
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
              children: " entry"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " in"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "read_dir"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "directory"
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
              children: " entry"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " entry"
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
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " entry"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "path"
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
              children: " metadata"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " entry"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "metadata"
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
              children: ";"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        if"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " metadata"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "is_file"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&&"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "extension"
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
              children: "is_some_and"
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
              children: "ext"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " ext"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " =="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"mdx\\""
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
                color: "#EA8B93"
              },
              children: "            found"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "push"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "display"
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
              children: "to_string"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "());"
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    found"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "sort"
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
                color: "#E5C07B"
              },
              children: "    Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "found"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<()> {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "    fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "create_dir_all"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"nightfall-out/nested\\""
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "list_markdown"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Path"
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
                color: "#98C379"
              },
              children: "\\"content\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "))"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "len"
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
              children: ":?"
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
                color: "#E5C07B"
              },
              children: "fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "metadata"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"content\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "?."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "is_dir"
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
                color: "#E5C07B"
              },
              children: "    Ok"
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
              children: "}"
            })
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "read_dir"
      }), " выдаёт ", jsx(_components.code, {
        children: "Result<DirEntry>"
      }), ", потому что каждая запись читается отдельно — одна плохая\\r\\nзапись не должна обрывать весь листинг. ", jsx(_components.code, {
        children: "entry.metadata()"
      }), " избегает второго обращения к пути.\\r\\n", jsx(_components.code, {
        children: "symlink_metadata"
      }), " смотрит на саму ссылку; ", jsx(_components.code, {
        children: "metadata"
      }), " идёт за ней, из-за чего симлинк может вывести\\r\\nза пределы каталога, который вы думали, что сканируете."]
    }), "\\n", jsx(_components.h2, {
      id: "шаблон-атомарной-замены",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#шаблон-атомарной-замены",
        children: "Шаблон атомарной замены"
      })
    }), "\\n", jsx(_components.p, {
      children: "Запись конфигурационного файла на месте — это баг с потерей данных, который ждёт отключения питания:\\r\\nобрезали, упали — и старое содержимое исчезло. Пишите рядом с целью, сбросьте на диск, затем\\r\\nпереименуйте:"
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "fs"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "File"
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
              children: "io"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Write"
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
              children: "path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Path"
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
              children: " write_atomic"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "target"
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
              children: "Path"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "contents"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<()> {"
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
              children: " temporary"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " target"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "with_extension"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"tmp\\""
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
              children: "    {"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        let"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " File"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "create"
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
              children: "temporary"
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
                color: "#EA8B93"
              },
              children: "        file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "write_all"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "contents"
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
                color: "#EA8B93"
              },
              children: "        file"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "sync_all"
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
              children: "; "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// durability before the rename"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "    }"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "    fs"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "rename"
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
              children: "temporary"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "target"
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
              children: "; "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// atomic on the same filesystem"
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
              children: "(())"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " target"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Path"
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
                color: "#98C379"
              },
              children: "\\"nightfall-state.txt\\""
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
              children: ":?"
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
                color: "#61AFEF"
              },
              children: "write_atomic"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "target"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "b\\"chapter=12"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n"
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
      children: ["Переименование должно быть в пределах одной файловой системы, поэтому временный файл живёт в каталоге\\r\\nцели, а не в системном temp. ", jsx(_components.code, {
        children: "sync_all"
      }), " перед переименованием — это то, что превращает «обычно\\r\\nработает» в «новый файл на диске до того, как старое имя на него укажет»."]
    }), "\\n", jsx(_components.h2, {
      id: "терминалы-каналы-и-сломанный-pipe",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#терминалы-каналы-и-сломанный-pipe",
        children: "Терминалы, каналы и сломанный pipe"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "stdout"
      }), " построчно буферизован, когда это терминал, и блочно буферизован, когда это канал.\\r\\n", jsx(_components.code, {
        children: "println!"
      }), " паникует, если запись не удалась, а именно это и происходит в ", jsx(_components.code, {
        children: "book | head -1"
      }), ": читатель\\r\\nзакрывается, следующая запись получает ", jsx(_components.code, {
        children: "BrokenPipe"
      }), ", и макрос паникует с сообщением, похожим на\\r\\nпадение."]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "src/main.rs"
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
              children: "io"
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
                color: "#D19A66"
              },
              children: "self"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "BufRead"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Write"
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
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " run"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<()> {"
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
              children: " stdin"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "stdin"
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " stdout"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "stdout"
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
              children: "lock"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(); "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// one lock, not one per line"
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
              children: "    for"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " in"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " stdin"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "lock"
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
              children: "lines"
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
              children: " line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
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
                color: "#D18DE6"
              },
              children: "        if"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " =="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"quit\\""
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
              children: "            break"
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
              children: "        }"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        if"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " let"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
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
                color: "#61AFEF"
              },
              children: " writeln!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "stdout"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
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
                color: "#EA8B93"
              },
              children: "line"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "to_uppercase"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "()) {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "            if"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " error"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "kind"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "=="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "ErrorKind"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "BrokenPipe"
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
              children: "                return"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Ok"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(());"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "            }"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "            return"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Err"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "error"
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    stdout"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "flush"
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
              children: " io"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<()> {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "    run"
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
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["В настоящем CLI ", jsx(_components.code, {
        children: "run()"
      }), " — это ещё и место, где вы маршрутизируете диагностику: ", jsx(_components.code, {
        children: "eprintln!"
      }), " в stderr\\r\\nне буферизован и остаётся видимым, когда stdout перенаправлен в файл. Утилиты, которые печатают\\r\\nпрогресс в stdout и попадают в пайп ", jsx(_components.code, {
        children: "grep"
      }), ", портят собственный вывод; именно эту ошибку и\\r\\nпредотвращает это соглашение."]
    }), "\\n", jsxs(Exercise, {
      title: "Tail без чтения всего мира",
      children: [jsxs(_components.p, {
        children: ["Напишите ", jsx(_components.code, {
          children: "fn tail(path: &Path, lines: usize) -> io::Result<Vec<String>>"
        }), ", которая возвращает\\r\\nпоследние ", jsx(_components.code, {
          children: "lines"
        }), " строк файла, читая с конца блоками по 4 КиБ и никогда не читая больше, чем нужно.\\r\\nОбработайте случай, когда файл короче одного блока. Затем добавьте помощник ", jsx(_components.code, {
          children: "count_lines(path)"
        }), ",\\r\\nкоторый стримит через ", jsx(_components.code, {
          children: "BufReader"
        }), ", и сравните поведение на файле без завершающего перевода строки."]
      }), jsxs(Reveal, {
        children: [jsx(_components.figure, {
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
                  children: "fs"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "File"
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
                  children: "io"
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
                    color: "#D19A66"
                  },
                  children: "self"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "BufRead"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "BufReader"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Read"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Seek"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "SeekFrom"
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
                  children: "path"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Path"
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
                  children: " tail"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "path"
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
                  children: "Path"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "wanted"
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
                  children: " io"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Result"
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
                    color: "#E5C07B"
                  },
                  children: "String"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ">> {"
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
                    color: "#D18DE6"
                  },
                  children: " mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " file"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " File"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "open"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "path"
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
                    color: "#D18DE6"
                  },
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " length"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " file"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "metadata"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "()"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "?."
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
                    color: "#D18DE6"
                  },
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " block"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 4"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " *"
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 1024_"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "u64"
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
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " collected"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " Vec"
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
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " end"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " length"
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
                  children: "    while"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " end"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " >"
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 0"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " &&"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " collected"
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
                    color: "#56B6C2"
                  },
                  children: "<="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " wanted"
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
                  children: " start"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " end"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "saturating_sub"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "block"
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
                  children: "        file"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "seek"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "SeekFrom"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "Start"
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
                    color: "#ABB2BF"
                  },
                  children: "))"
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
                    color: "#D18DE6"
                  },
                  children: "        let"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " buffer"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " vec!"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "["
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "0_"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "u8"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "; ("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "end"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " -"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " start"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ") "
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: "as"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " usize"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "];"
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "        file"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "read_exact"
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
                    color: "#D18DE6"
                  },
                  children: "mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " buffer"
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
                    color: "#D18DE6"
                  },
                  children: "        let"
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
                    color: "#E5C07B"
                  },
                  children: " String"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "from_utf8_lossy"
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
                  children: "buffer"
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
                  children: "        let"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " chunk"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ":"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " Vec"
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
                  children: "> "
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
                  children: "lines"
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
                  children: "map"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "str"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "to_string"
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
                  children: "collect"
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
                    color: "#EA8B93"
                  },
                  children: "        chunk"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "extend"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "collected"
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
                  children: "        collected"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " chunk"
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
                    color: "#EA8B93"
                  },
                  children: "        end"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " start"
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
                    color: "#EA8B93"
                  },
                  children: "        block"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " *="
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 2"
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
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " skip"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " collected"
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
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "saturating_sub"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "wanted"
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
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "collected"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "split_off"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "skip"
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
                    color: "#D18DE6"
                  },
                  children: "fn"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " count_lines"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "path"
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
                  children: "Path"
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
                  children: " io"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Result"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "<"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "usize"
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
                    color: "#E5C07B"
                  },
                  children: "    Ok"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "BufReader"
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
                  children: "File"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "open"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "path"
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
                  children: "lines"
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
                  children: "count"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "())"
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
                  children: " io"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Result"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "<()> {"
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
                  children: " path"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " Path"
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
                    color: "#98C379"
                  },
                  children: "\\"Cargo.toml\\""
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
                  children: ":?"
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
                    color: "#61AFEF"
                  },
                  children: "tail"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "path"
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
                  children: ");"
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
                  children: "{}"
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: " lines\\""
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "count_lines"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "path"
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
                  children: "(())"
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
        }), jsxs(_components.p, {
          children: ["Блок удваивается на каждом шаге, поэтому общий объём работы остаётся пропорционален ответу, а не\\r\\nфайлу. ", jsx(_components.code, {
            children: "lines()"
          }), " считает логические строки, поэтому файл, заканчивающийся на ", jsx(_components.code, {
            children: "\\\\n"
          }), ", считается так\\r\\nже, как и тот, что не заканчивается — тогда как наивный ", jsx(_components.code, {
            children: "split('\\\\n').count()"
          }), " отличился бы на\\r\\nединицу, и именно эту ошибку и должен выявить пример."]
        })]
      })]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "io::Result"
          }), " плюс ", jsx(_components.code, {
            children: "ErrorKind"
          }), " — это поверхность ошибок; необработанные ошибки уходят через ", jsx(_components.code, {
            children: "?"
          }), " или\\r\\nтипизированное отображение."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "read"
          }), " может вернуть короткое чтение, ", jsx(_components.code, {
            children: "Ok(0)"
          }), " или ", jsx(_components.code, {
            children: "Interrupted"
          }), "; ", jsx(_components.code, {
            children: "read_to_end"
          }), " и ", jsx(_components.code, {
            children: "read_to_string"
          }), "\\r\\nобрабатывают все три случая."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "write"
          }), " может принять меньше байт, чем предложено. Для корректности используйте ", jsx(_components.code, {
            children: "write_all"
          }), "."]
        }), "\\n", jsxs(_components.li, {
          children: ["Оборачивайте файлы в ", jsx(_components.code, {
            children: "BufReader"
          }), "/", jsx(_components.code, {
            children: "BufWriter"
          }), "; сбрасывайте писатели явно, потому что ", jsx(_components.code, {
            children: "Drop"
          }), " не\\r\\nможет сообщить об ошибке."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "File::create"
          }), " обрезает; ", jsx(_components.code, {
            children: ".create_new(true)"
          }), " — атомарный режим «только если нет»."]
        }), "\\n", jsxs(_components.li, {
          children: ["Используйте ", jsx(_components.code, {
            children: "Path"
          }), "/", jsx(_components.code, {
            children: "PathBuf"
          }), ", никогда не склеивайте строки. ", jsx(_components.code, {
            children: "starts_with"
          }), " сравнивает компоненты."]
        }), "\\n", jsxs(_components.li, {
          children: ["Атомарная замена = временный файл в том же каталоге, ", jsx(_components.code, {
            children: "sync_all"
          }), ", затем ", jsx(_components.code, {
            children: "rename"
          }), "."]
        }), "\\n", jsxs(_components.li, {
          children: ["Обрабатывайте ", jsx(_components.code, {
            children: "BrokenPipe"
          }), " в CLI-утилитах; ", jsx(_components.code, {
            children: "println!"
          }), " на нём паникует."]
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
};`)(s,{}),l=[{id:`ioresult-и-виды-ошибок`,text:`io::Result и виды ошибок`,depth:2},{id:`read-байты-текст-и-правило-повтора`,text:`Read: байты, текст и правило повтора`,depth:2},{id:`буферизация-разница-между-работает-и-медленно`,text:`Буферизация: разница между «работает» и «медленно»`,depth:2},{id:`файлы-режимы-открытия-дозапись-и-позиционирование`,text:`Файлы: режимы открытия, дозапись и позиционирование`,depth:2},{id:`пути--это-не-строки`,text:`Пути — это не строки`,depth:2},{id:`каталоги-и-метаданные`,text:`Каталоги и метаданные`,depth:2},{id:`шаблон-атомарной-замены`,text:`Шаблон атомарной замены`,depth:2},{id:`терминалы-каналы-и-сломанный-pipe`,text:`Терминалы, каналы и сломанный pipe`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`ru`,slug:`input-and-output`,body:o,untranslated:!1})}export{f as default};