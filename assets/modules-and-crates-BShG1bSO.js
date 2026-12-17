import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{ht as t}from"./routing-DRcpCK2o.js";import{i as n,n as r,r as i,t as a}from"./chapter-page-BUpX0mqy.js";var o=e({default:()=>d,frontmatter:()=>u,headings:()=>l}),s={jsx:i,jsxs:n,Fragment:r},c=Function(`__solidJsx`,`__solidWeb`,`const Fragment = __solidJsx.Fragment;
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
        children: ["A crate is the unit the compiler sees; a package is the unit Cargo manages. Modules are the\\nvisibility boundaries inside a crate, and they are also a design tool: what you make ", jsx(_components.code, {
          children: "pub"
        }), " is the\\ncontract you have to keep. This chapter is the map from \\"one file\\" to a workspace that other\\npeople can depend on."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "the-four-words",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#the-four-words",
        children: "The four words"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Word"
          }), jsx(_components.th, {
            children: "Means"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "package"
          }), jsxs(_components.td, {
            children: ["A ", jsx(_components.code, {
              children: "Cargo.toml"
            }), " plus its sources. Has a name and a version."]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "crate"
          }), jsx(_components.td, {
            children: "One compilation unit: a library or a binary. A package can produce several."
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "module"
          }), jsx(_components.td, {
            children: "A namespace inside a crate, with its own visibility rules."
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "target"
          }), jsxs(_components.td, {
            children: ["What Cargo builds: ", jsx(_components.code, {
              children: "lib"
            }), ", ", jsx(_components.code, {
              children: "bin"
            }), ", ", jsx(_components.code, {
              children: "test"
            }), ", ", jsx(_components.code, {
              children: "bench"
            }), ", ", jsx(_components.code, {
              children: "example"
            }), "."]
          })]
        })]
      })]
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
              children: "nightfall/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "├── Cargo.toml"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "├── src/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "│   ├── lib.rs          ← crate root of the library \`nightfall\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "│   ├── main.rs         ← crate root of the binary \`nightfall\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "│   ├── parse/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "│   │   ├── mod.rs      ← module \`parse\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "│   │   └── lexer.rs    ← module \`parse::lexer\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "│   └── bin/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "│       └── replay.rs   ← extra binary target \`replay\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "└── tests/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "    └── roundtrip.rs    ← integration test crate"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "cargo new nightfall"
      }), " makes a binary. ", jsx(_components.code, {
        children: "cargo new --lib nightfall"
      }), " makes a library. Adding both\\n", jsx(_components.code, {
        children: "src/lib.rs"
      }), " and ", jsx(_components.code, {
        children: "src/main.rs"
      }), " gives you a library and a binary in one package, which is the usual\\nshape for a CLI with a testable core: the binary is a thin ", jsx(_components.code, {
        children: "main"
      }), " that calls the library."]
    }), "\\n", jsx(_components.h2, {
      id: "declaring-the-tree",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#declaring-the-tree",
        children: "Declaring the tree"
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
              children: " mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " parse {"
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
              children: " mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " lexer {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "        pub"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " tokens"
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
              children: " Vec"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "str"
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
              children: "            input"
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
              children: " count"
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
              children: " usize"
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
                color: "#E5C07B"
              },
              children: "        lexer"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "tokens"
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
              children: "len"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// sibling access needs no \`super\`"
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
              children: " count"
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
              children: " usize"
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
              children: "    crate"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "parse"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "count"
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
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// \`crate::\` starts at the crate root"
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
      children: ["Inline ", jsx(_components.code, {
        children: "mod"
      }), " blocks are real modules. Once a file grows, move it out:"]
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
              children: " mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " parse;      "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// loads src/parse.rs or src/parse/mod.rs"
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
              children: " internal;       "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// private module: callers cannot name it"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Two layout styles are equally valid: ", jsx(_components.code, {
        children: "src/parse.rs"
      }), " beside ", jsx(_components.code, {
        children: "src/parse/lexer.rs"
      }), ", or\\n", jsx(_components.code, {
        children: "src/parse/mod.rs"
      }), ". The first is preferred in modern code because it keeps the file list flat."]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "No implicit file discovery",
      children: jsxs(_components.p, {
        children: ["Rust does not scan directories. Every module must be declared with ", jsx(_components.code, {
          children: "mod"
        }), " from its parent. A file\\nthat is never declared is simply not compiled, which is why \\"my new file is ignored\\" means \\"the\\n", jsx(_components.code, {
          children: "mod"
        }), " line is missing\\"."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "visibility-is-opt-in-and-per-item",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#visibility-is-opt-in-and-per-item",
        children: "Visibility is opt-in and per-item"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Items are private by default. ", jsx(_components.code, {
        children: "pub"
      }), " exposes them one level at a time:"]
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
              children: " struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Config"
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
              children: " name"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " String"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ",       "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// visible everywhere"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    retries"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ",            "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// visible only inside this module tree"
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
                color: "#E5C07B"
              },
              children: " Config"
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
                color: "#D18DE6"
              },
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " new"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "name"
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
              children: "name"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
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
              children: "to_string"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "retries"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 3"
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
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "crate"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " retries"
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
              children: " u8"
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
              children: "retries "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// crate-wide, but not part of the public API"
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
              children: " describe"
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
                color: "#61AFEF"
              },
              children: "        format!"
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
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " retries)\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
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
              children: "name, "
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
                color: "#61AFEF"
              },
              children: "retries"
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
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Modifier"
          }), jsx(_components.th, {
            children: "Visible to"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "(none)"
          }), jsx(_components.td, {
            children: "the current module and its descendants"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "pub(crate)"
            })
          }), jsx(_components.td, {
            children: "any module in this crate"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "pub(super)"
            })
          }), jsx(_components.td, {
            children: "the parent module"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "pub(in crate::parse)"
            })
          }), jsx(_components.td, {
            children: "that path only"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "pub"
            })
          }), jsx(_components.td, {
            children: "everyone, including external crates"
          })]
        })]
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["A struct's fields are separate items from the struct. Making the type ", jsx(_components.code, {
        children: "pub"
      }), " while keeping fields\\nprivate is the standard way to protect an invariant — callers can hold a ", jsx(_components.code, {
        children: "Config"
      }), " but only\\n", jsx(_components.code, {
        children: "Config::new"
      }), " can build one."]
    }), "\\n", jsx(_components.h2, {
      id: "imports-re-exports-and-the-public-surface",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#imports-re-exports-and-the-public-surface",
        children: "Imports, re-exports, and the public surface"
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
              children: "mod"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " stats {"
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
                color: "#D18DE6"
              },
              children: "        if"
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
              children: "is_empty"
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
              children: "            return"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 0"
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
                color: "#EA8B93"
              },
              children: "        values"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// Re-export: callers write \`nightfall::mean\`, not \`nightfall::stats::mean\`."
            })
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
              children: " use"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " stats"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "mean;"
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
              children: " describe"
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
              children: ":.2"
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
              children: "mean"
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
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "pub use"
      }), " is how a crate presents a curated API while keeping internals free to move. A common\\nshape is a private ", jsx(_components.code, {
        children: "inner"
      }), " module plus a handful of re-exports at the root."]
    }), "\\n", jsx(_components.p, {
      children: "Rules that keep imports readable:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "use crate::..."
        }), " for this crate, ", jsx(_components.code, {
          children: "use std::..."
        }), " for the standard library, bare paths for\\ndependencies."]
      }), "\\n", jsxs(_components.li, {
        children: ["Import types and traits, but prefer qualified calls for functions used once\\n(", jsx(_components.code, {
          children: "serde_json::to_string"
        }), "), so the reader can see where the behaviour comes from."]
      }), "\\n", jsxs(_components.li, {
        children: ["Glob imports (", jsx(_components.code, {
          children: "use prelude::*"
        }), ") belong in preludes and tests, not in library code."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "as"
        }), " renames sparingly: ", jsx(_components.code, {
          children: "use std::fmt::Result as FmtResult"
        }), " is clearer than shadowing ", jsx(_components.code, {
          children: "Result"
        }), "."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "cargotoml-field-by-field",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#cargotoml-field-by-field",
        children: "Cargo.toml, field by field"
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
              children: " \\"0.3.1\\""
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
              children: " \\"1.85\\""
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
              children: " \\"A small static site generator\\""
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
              children: "repository"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"https://example.com/nightfall\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "keywords"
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
              children: "\\"static\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"site\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"generator\\""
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
              children: "categories"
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
              children: "\\"command-line-utilities\\""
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
              children: "default-run"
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
              children: "] }"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "serde_json"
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
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "clap"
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
              children: " \\"4\\""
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
              children: "tempfile"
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
              children: "\\"watch\\""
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
              children: "watch"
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "embed-assets"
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
              children: " \\"forbid\\""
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
              children: "dbg_macro"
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
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "print_stdout"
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
              children: "strip"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"symbols\\""
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "edition"
        }), " is per package and does not change your APIs. ", jsx(_components.code, {
          children: "rust-version"
        }), " is your MSRV; Cargo\\nrefuses to resolve dependencies that need newer compilers."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "license"
        }), " should be an SPDX expression; ", jsx(_components.code, {
          children: "license-file"
        }), " is for non-standard licences."]
      }), "\\n", jsxs(_components.li, {
        children: ["Version requirements are ranges. ", jsx(_components.code, {
          children: "\\"1\\""
        }), " means ", jsx(_components.code, {
          children: ">=1.0.0, <2.0.0"
        }), "; ", jsx(_components.code, {
          children: "\\"1.2\\""
        }), " means ", jsx(_components.code, {
          children: ">=1.2.0, <2.0.0"
        }), ".\\nPin exact versions only for binaries with lockfiles, not for libraries."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "[lints]"
        }), " is the supported way to configure rustc and Clippy per package; it replaces\\n", jsx(_components.code, {
          children: "#![deny(...)]"
        }), " attributes scattered across files."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "features-are-additive",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#features-are-additive",
        children: "Features are additive"
      })
    }), "\\n", jsx(_components.p, {
      children: "A feature must never remove code or change behaviour in a way another crate can observe. Cargo may\\nunify features across the dependency graph, so \\"feature X enables extra support\\" is safe and\\n\\"feature X disables the default\\" is not."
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
              children: "\\"std\\""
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
              children: "std"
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
              children: "\\"dep:serde\\""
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
              children: "\\"std\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"dep:serde_json\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "dep:serde"
      }), " exposes an optional dependency as a feature without creating an implicit feature name.\\nFor no-std crates, that is how ", jsx(_components.code, {
        children: "std"
      }), " support is wired: ", jsx(_components.code, {
        children: "#![cfg_attr(not(feature = \\"std\\"), no_std)]"
      }), "."]
    }), "\\n", jsx(Callout, {
      kind: "tip",
      title: "Test the feature matrix",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "cargo check --all-features"
        }), " catches the easy breakage. The hard breakage is a single feature in\\nisolation: ", jsx(_components.code, {
          children: "cargo check --no-default-features"
        }), " and ", jsx(_components.code, {
          children: "cargo check --no-default-features --features   json"
        }), ". CI should run all three, because your users will."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "workspaces",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#workspaces",
        children: "Workspaces"
      })
    }), "\\n", jsx(_components.p, {
      children: "A workspace shares one lockfile, one target directory, and optionally one version:"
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
              children: "\\"crates/core\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"crates/cli\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"xtask\\""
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
              children: " \\"0.3.1\\""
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
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "toml",
        "data-theme": "one-dark-pro",
        children: "crates/cli/Cargo.toml"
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
              children: " \\"nightfall-cli\\""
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
              children: "."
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
              children: "."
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
              children: "."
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
              children: "."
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
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "nightfall-core"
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
              children: " \\"../core\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " }"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "resolver = \\"3\\""
      }), " is the edition-2024 default: it respects ", jsx(_components.code, {
        children: "rust-version"
      }), " during dependency\\nresolution and enables the newer feature unification rules. Keeping shared dependency versions in\\n", jsx(_components.code, {
        children: "[workspace.dependencies]"
      }), " is the single biggest maintenance win in a multi-crate repository — one\\nplace to bump, no accidental duplicate versions."]
    }), "\\n", jsx(Callout, {
      kind: "note",
      title: "Path dependencies and publishing",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "path = \\"../core\\""
        }), " is fine locally but must carry a ", jsx(_components.code, {
          children: "version"
        }), " to be publishable:\\n", jsx(_components.code, {
          children: "nightfall-core = { path = \\"../core\\", version = \\"0.3.1\\" }"
        }), ". Cargo strips the path when packaging\\nand resolves the version from crates.io, so publish in dependency order."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "conditional-compilation",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#conditional-compilation",
        children: "Conditional compilation"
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
              children: " platform"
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
                color: "#56B6C2"
              },
              children: " &"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "'static"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " str"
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
              children: "    if"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " cfg!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "target_os"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"windows\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "        \\"windows\\""
            })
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
                color: "#D18DE6"
              },
              children: " if"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " cfg!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "target_arch"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"wasm32\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "        \\"wasm\\""
            })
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
                color: "#98C379"
              },
              children: "        \\"unix-like\\""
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
              children: "target_os "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"windows\\""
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
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " path_separator"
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
              children: " char"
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
                color: "#ABB2BF"
              },
              children: "    '"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\\\\\"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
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
              children: "not"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "target_os "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"windows\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "))]"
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
              children: " fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " path_separator"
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
              children: " char"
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
                color: "#ABB2BF"
              },
              children: "    '"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "/"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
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
        children: "cfg!"
      }), " is a boolean expression evaluated at compile time; ", jsx(_components.code, {
        children: "#[cfg(...)]"
      }), " removes the item entirely.\\nUse ", jsx(_components.code, {
        children: "cfg!"
      }), " for small differences inside one function and ", jsx(_components.code, {
        children: "#[cfg]"
      }), " when an entire implementation\\ndiffers. Avoid ", jsx(_components.code, {
        children: "#[cfg(feature = ...)]"
      }), " scattered through a module when a module boundary would do —\\nit keeps the compiler honest about what each feature actually adds."]
    }), "\\n", jsx(_components.h2, {
      id: "documentation-is-part-of-the-crate",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#documentation-is-part-of-the-crate",
        children: "Documentation is part of the crate"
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
          children: [jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//! Nightfall: a small static site generator."
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//!"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//! \`\`\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//! let pages = nightfall_docs::page_count(&[\\"a.md\\", \\"b.md\\"]);"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//! assert_eq!(pages, 2);"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "//! \`\`\`"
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
              children: "/// Counts pages in a list of source paths."
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "///"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "/// # Examples"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "///"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "/// \`\`\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "/// assert_eq!(nightfall_docs::page_count(&[\\"index.md\\"]), 1);"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "/// \`\`\`"
            })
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
              children: " page_count"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "paths"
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
                color: "#56B6C2"
              },
              children: "&"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "str"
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
              children: " usize"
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
              children: "    paths"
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
      })]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "//!"
      }), " documents the enclosing item (usually the crate or module); ", jsx(_components.code, {
        children: "///"
      }), " documents the next item.\\nCode in doc comments runs as a doctest under ", jsx(_components.code, {
        children: "cargo test"
      }), ", which makes examples trustworthy by\\nconstruction. ", jsx(_components.code, {
        children: "cargo doc --open"
      }), " renders the API; ", jsx(_components.code, {
        children: "#![warn(missing_docs)]"
      }), " keeps the surface\\ndocumented as it grows."]
    }), "\\n", jsx(_components.h2, {
      id: "publishing-in-order",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#publishing-in-order",
        children: "Publishing, in order"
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
              children: " cargo package --list          "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# what will actually ship"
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
              children: " cargo publish --dry-run"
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
              children: " cargo publish"
            })]
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "cargo package"
      }), " builds from a clean copy of the files Cargo will include, so it catches missing\\nfiles and ", jsx(_components.code, {
        children: "path"
      }), " dependencies without the ", jsx(_components.code, {
        children: "version"
      }), ". Once published, a version is immutable: you\\ncan ", jsx(_components.code, {
        children: "cargo yank"
      }), " it to stop new resolutions, but existing lockfiles keep working. That is why the\\nversion number is a promise, not a label."]
    }), "\\n", jsxs(Exercise, {
      title: "Split a single file into modules",
      children: [jsxs(_components.p, {
        children: ["Given a file with a parser, a formatter and a ", jsx(_components.code, {
          children: "main"
        }), ", split it into ", jsx(_components.code, {
          children: "src/lib.rs"
        }), " with modules\\n", jsx(_components.code, {
          children: "parse"
        }), " and ", jsx(_components.code, {
          children: "format"
        }), ", keep one function re-exported at the crate root, and add a private helper\\nthat neither module exposes. Then write a test that uses only the public surface."]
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
                  children: "mod"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: " internal {"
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
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: "crate"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ") "
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: "fn"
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
                  children: "        input"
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
                  children: "pub"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " mod"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: " parse {"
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
                  children: " words"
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
                  children: "> {"
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "        super"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "internal"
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
                    color: "#EA8B93"
                  },
                  children: "input"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ")"
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "            ."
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
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "            ."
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
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "            ."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "collect"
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
                  children: "pub"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " mod"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: " format {"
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
                  children: " join"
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
                  children: "String"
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
                    color: "#EA8B93"
                  },
                  children: "        words"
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
                  children: "pub"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " use"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " format"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "join;"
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
                  children: " round_trip"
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
                  children: " words"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " parse"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "::"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "words"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"  Night  FALL \\""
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
                  children: "join"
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
                  children: "words"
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
          children: [jsx(_components.code, {
            children: "internal"
          }), " is private to the crate, so the test can reach it through ", jsx(_components.code, {
            children: "super"
          }), " but external users\\ncannot. ", jsx(_components.code, {
            children: "pub use format::join"
          }), " keeps the ergonomic entry point at the root. The test only calls\\npublic functions, which is exactly what a downstream crate would do."]
        })]
      })]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsxs(_components.li, {
          children: ["A package is a ", jsx(_components.code, {
            children: "Cargo.toml"
          }), "; a crate is one compilation unit; a module is a namespace."]
        }), "\\n", jsxs(_components.li, {
          children: ["Modules must be declared with ", jsx(_components.code, {
            children: "mod"
          }), "; files are not discovered automatically."]
        }), "\\n", jsxs(_components.li, {
          children: ["Visibility is private by default; ", jsx(_components.code, {
            children: "pub(crate)"
          }), " and friends scope it precisely."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "pub use"
          }), " is the curated API; internals stay free to move."]
        }), "\\n", jsx(_components.li, {
          children: "Features must be additive; test default, none, and individual features."
        }), "\\n", jsx(_components.li, {
          children: "Workspaces share versions, lockfile and target dir; put shared dependency versions in the root."
        }), "\\n", jsx(_components.li, {
          children: "Doc comments are compiled as doctests, so examples stay true."
        }), "\\n", jsx(_components.li, {
          children: "Publishing is a one-way door: version numbers are promises."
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
};`)(s,{}),l=[{id:`the-four-words`,text:`The four words`,depth:2},{id:`declaring-the-tree`,text:`Declaring the tree`,depth:2},{id:`visibility-is-opt-in-and-per-item`,text:`Visibility is opt-in and per-item`,depth:2},{id:`imports-re-exports-and-the-public-surface`,text:`Imports, re-exports, and the public surface`,depth:2},{id:`cargotoml-field-by-field`,text:`Cargo.toml, field by field`,depth:2},{id:`features-are-additive`,text:`Features are additive`,depth:2},{id:`workspaces`,text:`Workspaces`,depth:2},{id:`conditional-compilation`,text:`Conditional compilation`,depth:2},{id:`documentation-is-part-of-the-crate`,text:`Documentation is part of the crate`,depth:2},{id:`publishing-in-order`,text:`Publishing, in order`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`en`,slug:`modules-and-crates`,body:o,untranslated:!1})}export{f as default};