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
  }, {Callout, Exercise, KeyPoints, Lede, Reveal} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!Exercise) _missingMdxReference("Exercise", true);
  if (!KeyPoints) _missingMdxReference("KeyPoints", true);
  if (!Lede) _missingMdxReference("Lede", true);
  if (!Reveal) _missingMdxReference("Reveal", true);
  return jsxs(Fragment, {
    children: [jsx(Lede, {
      children: jsxs(_components.p, {
        children: ["A smart pointer is a struct that owns something and implements ", jsx(_components.code, {
          children: "Deref"
        }), " and ", jsx(_components.code, {
          children: "Drop"
        }), ", so it behaves\\nlike a reference and cleans up like an owner. Rust has three you will use constantly — ", jsx(_components.code, {
          children: "Box"
        }), ",\\n", jsx(_components.code, {
          children: "Rc"
        }), ", ", jsx(_components.code, {
          children: "Arc"
        }), " — and one you should reach for only with a reason: interior mutability."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "box-one-owner-heap-storage",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#box-one-owner-heap-storage",
        children: "Box: one owner, heap storage"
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
              children: "Debug"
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
              children: "enum"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Expr"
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
              children: "    Number"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "i64"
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
                color: "#61AFEF"
              },
              children: "    Add"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Box"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Expr"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">, "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Box"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Expr"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">),"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "    Negate"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Box"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Expr"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">),"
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
              children: " Expr"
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
              children: " eval"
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
              children: " i64"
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
                color: "#D19A66"
              },
              children: " self"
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
              children: "            Expr"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Number"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "value"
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
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "value"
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
              children: "            Expr"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Add"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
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
              children: "=>"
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
              children: "eval"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "+"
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
              children: "eval"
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
              children: "            Expr"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Negate"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "inner"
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
                color: "#56B6C2"
              },
              children: " -"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "inner"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "eval"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(),"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // (1 + 2) negated"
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
              children: " expression"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Expr"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Negate"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Box"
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
              children: "Expr"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Add"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "        Box"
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
              children: "Expr"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Number"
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
              children: ")),"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "        Box"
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
              children: "Expr"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "Number"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "2"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")),"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "    )));"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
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
                color: "#EA8B93"
              },
              children: "expression"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "eval"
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
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "Box<T>"
      }), " exists for three jobs:"]
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Recursive types."
        }), " ", jsx(_components.code, {
          children: "Expr"
        }), " contains ", jsx(_components.code, {
          children: "Box<Expr>"
        }), " because an enum cannot contain itself by value;\\nthe size would be infinite. The box is one pointer, so the size is known."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Trait objects."
        }), " ", jsx(_components.code, {
          children: "Box<dyn Error>"
        }), " erases the concrete type and owns the value."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Moving large values cheaply."
        }), " Passing a ", jsx(_components.code, {
          children: "Box<[u8; 65536]>"
        }), " moves eight bytes instead of 64 KB."]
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
              children: " boxed"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Box"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<["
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
                color: "#EA8B93"
              },
              children: "4"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]> "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Box"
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
              children: "(["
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
                color: "#D19A66"
              },
              children: "2"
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
              children: "]);"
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
                color: "#EA8B93"
              },
              children: "boxed"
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
              children: "u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">());"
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
              children: "    // Deref makes the box transparent for method calls."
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
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Box"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "str"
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
              children: "\\"night\\""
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
              children: "into_boxed_str"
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
              children: "text"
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
    }), "\\n", jsxs(_components.p, {
      children: ["A ", jsx(_components.code, {
        children: "Box<T>"
      }), " allocates on creation and frees on drop. There is no null and no shared ownership, so it\\nis the cheapest heap indirection Rust offers."]
    }), "\\n", jsx(_components.h2, {
      id: "rc-shared-ownership-one-thread",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#rc-shared-ownership-one-thread",
        children: "Rc: shared ownership, one thread"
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
              children: "Debug"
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
              children: "struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Node"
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
              children: "    label"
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
              children: "Node"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "label"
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
              children: "\\"root\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") });"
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " first"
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
              children: "); "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// increments the count"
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
              children: " second"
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
              children: " clones alive: "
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
              children: "first"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "label, "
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
              children: "strong_count"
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
              children: "    drop"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "first"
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
              children: "    drop"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "second"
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
              children: "\\"after drops: "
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
              children: "strong_count"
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
        children: "Rc<T>"
      }), " keeps a count beside the value. Cloning is cheap (one increment); the value is dropped when\\nthe last handle goes. It is not thread-safe — the count is a plain integer — and ", jsx(_components.code, {
        children: "Rc"
      }), " will not\\ncompile into a ", jsx(_components.code, {
        children: "thread::spawn"
      }), " (it is not ", jsx(_components.code, {
        children: "Send"
      }), "). That is a feature: the compiler stops you from\\nsharing it by accident."]
    }), "\\n", jsxs(_components.p, {
      children: ["Because ", jsx(_components.code, {
        children: "Rc"
      }), " hands out ", jsx(_components.code, {
        children: "&T"
      }), ", mutating behind it needs ", jsx(_components.code, {
        children: "RefCell"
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
              children: "RefCell"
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
                color: "#61AFEF"
              },
              children: "vec!"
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
              children: "]));"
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
              children: "    let"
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
              children: ");"
            })]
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
              children: "borrow_mut"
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
              children: "push"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "4"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");"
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
                color: "#EA8B93"
              },
              children: "reader"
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
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "Rc cycles leak",
      children: jsxs(_components.p, {
        children: ["Two ", jsx(_components.code, {
          children: "Rc"
        }), "s pointing at each other keep the count above zero forever. ", jsx(_components.code, {
          children: "Rc"
        }), " cannot detect cycles;\\nit is a reference count, not a collector. Break cycles with ", jsx(_components.code, {
          children: "Weak"
        }), " — a handle that does not\\nincrement the strong count — and upgrade with ", jsx(_components.code, {
          children: "Weak::upgrade()"
        }), ", which returns ", jsx(_components.code, {
          children: "Option<Rc<T>>"
        }), "."]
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
              children: "rc"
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
              children: "Rc"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Weak"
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
              children: "struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Parent"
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
              children: "    name"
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
              children: ","
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    child"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " RefCell"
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
              children: "Child"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">>>,"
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
              children: "struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Child"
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
              children: "    name"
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
              children: ","
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Weak"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Parent"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">, "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// does not keep the parent alive"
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
              children: " parent"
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
              children: "Parent"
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
              children: "\\"root\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "child"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " RefCell"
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
              children: "None"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") });"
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
              children: " child"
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
              children: "Child"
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
              children: "\\"leaf\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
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
              children: "downgrade"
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
              children: "parent"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") });"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "    *"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "child"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "borrow_mut"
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
              children: "child"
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
              children: "    println!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "        \\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " -> "
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " -> "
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
              children: ","
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "        parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "name,"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "        child"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "name,"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "        child"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "upgrade"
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
              children: "parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " parent"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "name"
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
              children: "())"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "    );"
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
      children: ["That is the standard shape for trees with upward links and for caches. If you find yourself adding\\n", jsx(_components.code, {
        children: "Weak"
      }), " everywhere, a slotmap or arena with indices is usually simpler and faster (chapter 22)."]
    }), "\\n", jsx(_components.h2, {
      id: "arc-shared-ownership-across-threads",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#arc-shared-ownership-across-threads",
        children: "Arc: shared ownership across threads"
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
              children: "Arc"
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
                color: "#ABB2BF"
              },
              children: "thread;"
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
              children: " config"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Arc"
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
                color: "#61AFEF"
              },
              children: "vec!"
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
              children: "\\"night\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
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
              children: "\\"fall\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")]);"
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
              children: " handles"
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
              children: " index"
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
              children: "2"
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
              children: " config"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Arc"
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
              children: "config"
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
              children: "        handles"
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
                color: "#E5C07B"
              },
              children: "thread"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "spawn"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: "move"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ||"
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
              children: "            format!"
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
              children: "index"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: ": "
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
              children: "config"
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
              children: "\\"+\\""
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
              children: "        }));"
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
              children: "    for"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " handle"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " in"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " handles"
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
              children: "handle"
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
              children: "\\"worker panicked\\""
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
      children: [jsx(_components.code, {
        children: "Arc<T>"
      }), " is ", jsx(_components.code, {
        children: "Rc<T>"
      }), " with atomic counts: ", jsx(_components.code, {
        children: "Send + Sync"
      }), " when ", jsx(_components.code, {
        children: "T: Send + Sync"
      }), ". The cost is one\\natomic increment and decrement per clone — negligible per task, measurable in a per-item hot loop.\\nTwo idioms follow:"]
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "Arc<str>"
        }), " and ", jsx(_components.code, {
          children: "Arc<[u8]>"
        }), " avoid the double indirection of ", jsx(_components.code, {
          children: "Arc<String>"
        }), " and make slicing cheap."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "Arc::make_mut"
        }), " clones the payload only if the handle is shared, giving copy-on-write semantics."]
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
              children: "Arc"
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
                color: "#D18DE6"
              },
              children: " mut"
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
              children: " Arc"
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
              children: "\\"night\\""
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
                color: "#EA8B93"
              },
              children: " clone"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Arc"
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
              children: ");"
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
              children: "    // Shared: \`make_mut\` clones the string, leaving \`clone\` untouched."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "    Arc"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "make_mut"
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
              children: " shared"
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
              children: "push_str"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"fall\\""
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
              children: "shared"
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
              children: "clone"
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
            children: " "
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "    drop"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "clone"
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
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Unique: \`make_mut\` mutates in place, no allocation."
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "    Arc"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "make_mut"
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
              children: " shared"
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
              children: "push"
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
              children: "!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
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
              children: "shared"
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
      })]
    }), "\\n", jsx(_components.h2, {
      id: "interior-mutability-and-when-it-is-the-right-tool",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#interior-mutability-and-when-it-is-the-right-tool",
        children: "Interior mutability, and when it is the right tool"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Type"
          }), jsx(_components.th, {
            children: "Thread-safe"
          }), jsx(_components.th, {
            children: "Use when"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Cell<T>"
            })
          }), jsx(_components.td, {
            children: "no"
          }), jsxs(_components.td, {
            children: ["small ", jsx(_components.code, {
              children: "Copy"
            }), " values, get/set"]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "RefCell<T>"
            })
          }), jsx(_components.td, {
            children: "no"
          }), jsx(_components.td, {
            children: "any value, runtime-checked borrows"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "OnceLock<T>"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "write once, read many"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "LazyLock<T>"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "computed once on first use"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Mutex<T>"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "exclusive access across threads"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "RwLock<T>"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "many readers, occasional writer"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "AtomicUsize"
            }), " etc."]
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "counters and flags, no payload"
          })]
        })]
      })]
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
              children: "LazyLock"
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
              children: " Metrics"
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
              children: "    hits"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Cell"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u64"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">,"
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
              children: " Metrics"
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
              children: " record"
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
              children: ") {"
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
              children: "hits"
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
              children: "hits"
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
              children: "() "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "+"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 1"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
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
              children: " TABLE"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " LazyLock"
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
              children: "u32"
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
              children: " LazyLock"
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
                color: "#56B6C2"
              },
              children: "||"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ".."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "4"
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
              children: "step"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " step"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " step"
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
              children: "());"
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
              children: " metrics"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Metrics"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "hits"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Cell"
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
              children: ") };"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    metrics"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "record"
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
              children: "    metrics"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "record"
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
              children: "{}"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " {"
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
              children: "metrics"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "hits"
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
              children: "(), "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "*"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "TABLE"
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
      children: [jsx(_components.code, {
        children: "Cell"
      }), " requires ", jsx(_components.code, {
        children: "T: Copy"
      }), " for ", jsx(_components.code, {
        children: "get"
      }), ", which is why it is limited to small values. ", jsx(_components.code, {
        children: "RefCell"
      }), " checks\\nthe same borrow rules at runtime and panics on violation: ", jsx(_components.code, {
        children: "already borrowed: BorrowMutError"
      }), "\\nmeans you tried to mutate while a read guard was alive. Prefer restructuring so the borrow ends\\nbefore the mutation; use ", jsx(_components.code, {
        children: "try_borrow_mut"
      }), " when a panic would be unacceptable."]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "OnceLock"
      }), " and ", jsx(_components.code, {
        children: "LazyLock"
      }), " replace the ", jsx(_components.code, {
        children: "lazy_static!"
      }), " and ", jsx(_components.code, {
        children: "once_cell"
      }), " crates for most uses:\\n", jsx(_components.code, {
        children: "LazyLock"
      }), " for values computed on first access, ", jsx(_components.code, {
        children: "OnceLock"
      }), " when initialisation needs to happen at a\\nspecific point and may fail."]
    }), "\\n", jsx(_components.h2, {
      id: "why-smart-pointers-feel-like-references",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#why-smart-pointers-feel-like-references",
        children: "Why smart pointers feel like references"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Both ", jsx(_components.code, {
        children: "Box"
      }), " and ", jsx(_components.code, {
        children: "Rc"
      }), " implement ", jsx(_components.code, {
        children: "Deref<Target = T>"
      }), ", so ", jsx(_components.code, {
        children: "boxed.method()"
      }), " calls ", jsx(_components.code, {
        children: "T"
      }), "'s method and\\n", jsx(_components.code, {
        children: "&*boxed"
      }), " gives ", jsx(_components.code, {
        children: "&T"
      }), ". ", jsx(_components.code, {
        children: "Drop"
      }), " is what makes them owners. Any type can join this club:"]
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
              children: "struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Handle"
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
              children: "    value"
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
              children: "Deref"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " for"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Handle"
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
              children: "    type"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Target"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " str"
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
              children: "    fn"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " deref"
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
              children: " {"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "        &"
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
              children: "value"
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
                color: "#D18DE6"
              },
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " handle"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Handle"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "value"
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
              children: "\\"night\\""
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
                color: "#ABB2BF"
              },
              children: " {}"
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
              children: "handle"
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
              children: "(), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "handle"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "starts_with"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"ni\\""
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
      children: ["That is how ", jsx(_components.code, {
        children: "Arc<str>"
      }), ", ", jsx(_components.code, {
        children: "PathBuf"
      }), ", and semver versions feel native: they deref to the interesting\\npart."]
    }), "\\n", jsx(_components.h2, {
      id: "choosing",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#choosing",
        children: "Choosing"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Need"
          }), jsx(_components.th, {
            children: "Type"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Recursive type or trait object"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Box<T>"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Shared ownership, single thread"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Rc<T>"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Shared ownership, many threads"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Arc<T>"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Mutation through a shared reference, single thread"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Rc<RefCell<T>>"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Mutation across threads"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "Arc<Mutex<T>>"
            }), " / ", jsx(_components.code, {
              children: "Arc<RwLock<T>>"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Parent/back link in a tree"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Weak<T>"
            })
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Global computed once"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "LazyLock"
            }), " / ", jsx(_components.code, {
              children: "OnceLock"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Copy-on-write"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "Cow"
            }), " or ", jsx(_components.code, {
              children: "Arc::make_mut"
            })]
          })]
        })]
      })]
    }), "\\n", jsxs(Exercise, {
      title: "A tree you can walk both ways",
      children: [jsxs(_components.p, {
        children: ["Build a ", jsx(_components.code, {
          children: "Tree"
        }), " with ", jsx(_components.code, {
          children: "Rc<RefCell<TreeNode>>"
        }), " nodes, where each node holds a ", jsx(_components.code, {
          children: "Vec<Rc<RefCell<TreeNode>>>"
        }), "\\nof children and a ", jsx(_components.code, {
          children: "Weak"
        }), " parent. Provide ", jsx(_components.code, {
          children: "Tree::new(root_label)"
        }), ", ", jsx(_components.code, {
          children: "add_child(&Rc<...>, label)"
        }), ",\\nand ", jsx(_components.code, {
          children: "path_to_root(node) -> Vec<String>"
        }), "."]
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
                  children: "rc"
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
                  children: "Rc"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Weak"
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
                  children: "struct"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " TreeNode"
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
                  children: "    label"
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
                  children: ","
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "    parent"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ":"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " Weak"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "<"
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
                  children: "TreeNode"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ">>,"
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "    children"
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
                  children: "TreeNode"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ">>>,"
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
                  children: "type"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " Node"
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
                    color: "#ABB2BF"
                  },
                  children: "<"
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
                  children: "TreeNode"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ">>;"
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
                  children: " new_node"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "label"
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
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "parent"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ":"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " Weak"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "<"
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
                  children: "TreeNode"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ">>) "
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "->"
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " Node"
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
                  children: "    Rc"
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
                  children: "RefCell"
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
                  children: "TreeNode"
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
                  children: "        label"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: ":"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " label"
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
                    color: "#EA8B93"
                  },
                  children: "        parent"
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
                  children: "        children"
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
                  children: "(),"
                })]
              }), "\\n", jsx(_components.span, {
                "data-line": "",
                children: jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "    }))"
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
                  children: " add_child"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "parent"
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
                  children: "Node"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "label"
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
                  children: " Node"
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
                  children: " child"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " new_node"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "label"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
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
                  children: "downgrade"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "parent"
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
                    color: "#EA8B93"
                  },
                  children: "    parent"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "borrow_mut"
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
                    color: "#ABB2BF"
                  },
                  children: "children"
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
                  children: "child"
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
                    color: "#EA8B93"
                  },
                  children: "    child"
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
                  children: " path_to_root"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "node"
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
                  children: "Node"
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
                  children: " path"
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
                    color: "#EA8B93"
                  },
                  children: "node"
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
                    color: "#ABB2BF"
                  },
                  children: "label"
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
                  children: "()];"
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
                  children: " current"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " node"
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
                    color: "#ABB2BF"
                  },
                  children: "parent"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "upgrade"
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
                  children: "    while"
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
                  children: "parent"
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
                  children: " current"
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
                  children: "        path"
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
                  children: "parent"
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
                    color: "#ABB2BF"
                  },
                  children: "label"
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
                  children: "());"
                })]
              }), "\\n", jsxs(_components.span, {
                "data-line": "",
                children: [jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "        current"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " parent"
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
                    color: "#ABB2BF"
                  },
                  children: "parent"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "upgrade"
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
                    color: "#EA8B93"
                  },
                  children: "    path"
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
                  children: " root"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " new_node"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"root\\""
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: "Weak"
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
                  children: "    let"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " branch"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " add_child"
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
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"branch\\""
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
                  children: " leaf"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " add_child"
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
                  children: "branch"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"leaf\\""
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ");"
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
                  children: "path_to_root"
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
                  children: "leaf"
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
                  children: " descendants\\""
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
                    color: "#ABB2BF"
                  },
                  children: "children"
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
          })
        }), jsxs(_components.p, {
          children: ["Children are strong handles (the parent owns them); the parent link is weak (a child must not\\nkeep its parent alive, or the pair leaks). ", jsx(_components.code, {
            children: "Rc::downgrade"
          }), " at creation keeps that symmetry."]
        })]
      })]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "Box"
          }), " is one owner on the heap: recursive types, trait objects, large values."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "Rc"
          }), " shares within a thread; ", jsx(_components.code, {
            children: "Arc"
          }), " shares across threads at the cost of atomics."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "RefCell"
          }), " and ", jsx(_components.code, {
            children: "Cell"
          }), " move borrow checking to runtime; they are not thread-safe."]
        }), "\\n", jsxs(_components.li, {
          children: ["Cycles in ", jsx(_components.code, {
            children: "Rc"
          }), "/", jsx(_components.code, {
            children: "Arc"
          }), " leak; break them with ", jsx(_components.code, {
            children: "Weak"
          }), " and ", jsx(_components.code, {
            children: "upgrade"
          }), "."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "Arc::make_mut"
          }), " gives copy-on-write without extra bookkeeping."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "LazyLock"
          }), " and ", jsx(_components.code, {
            children: "OnceLock"
          }), " cover the global-lazy-value case without a dependency."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "Deref"
          }), " plus ", jsx(_components.code, {
            children: "Drop"
          }), " is all a type needs to behave like a smart pointer."]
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
};`)(s,{}),l=[{id:`box-one-owner-heap-storage`,text:`Box: one owner, heap storage`,depth:2},{id:`rc-shared-ownership-one-thread`,text:`Rc: shared ownership, one thread`,depth:2},{id:`arc-shared-ownership-across-threads`,text:`Arc: shared ownership across threads`,depth:2},{id:`interior-mutability-and-when-it-is-the-right-tool`,text:`Interior mutability, and when it is the right tool`,depth:2},{id:`why-smart-pointers-feel-like-references`,text:`Why smart pointers feel like references`,depth:2},{id:`choosing`,text:`Choosing`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`en`,slug:`smart-pointers`,body:o,untranslated:!1})}export{f as default};