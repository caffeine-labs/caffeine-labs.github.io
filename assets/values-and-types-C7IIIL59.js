import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{ht as t}from"./routing-DRcpCK2o.js";import{i as n,n as r,r as i,t as a}from"./chapter-page-5rN9B3Ca.js";var o=e({default:()=>d,frontmatter:()=>u,headings:()=>l}),s={jsx:i,jsxs:n,Fragment:r},c=Function(`__solidJsx`,`__solidWeb`,`const Fragment = __solidJsx.Fragment;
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
    h3: "h3",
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
      children: jsx(_components.p, {
        children: "Rust's type system is small at the surface and precise underneath. There are scalars, tuples,\\narrays, slices, and references — and almost everything else is a struct or an enum built from\\nthose. This chapter pins down the value model, because every borrow error you will ever read is\\nreally a statement about where a value lives and how big it is."
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Values in Rust have a size known at compile time, and most of them live on the stack until you\\nexplicitly put them somewhere else. A binding is a name for a place; it is not a pointer, and it is\\nnot a box. ", jsx(_components.code, {
        children: "let x = 5;"
      }), " reserves space for an ", jsx(_components.code, {
        children: "i32"
      }), " and writes five into it. When that space goes\\nout of scope, the value is gone. Nothing is freed, because nothing was allocated."]
    }), "\\n", jsx(_components.h2, {
      id: "scalars",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#scalars",
        children: "Scalars"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Four families, all ", jsx(_components.code, {
        children: "Copy"
      }), ": integers, floats, booleans, and characters."]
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Sized integers. The number is the bit width."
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
              children: " small"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " i8"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " -"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "128"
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
              children: " big"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u64"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 18_446_744_073_709_551_615"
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
              children: " index"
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
              children: "; "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// pointer-sized, used for indexing and lengths"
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
              children: "    // Floats are IEEE-754 binary32 / binary64."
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
              children: " ratio"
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
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "5_"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "f32"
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
              children: " precise"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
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
              children: "718_281_828_"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "f64"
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
              children: "    // bool is one byte, char is a Unicode scalar value."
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
              children: " ready"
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
              children: " letter"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " '"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "ß"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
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
              children: "small"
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
              children: "big"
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
              children: "index"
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
              children: "ratio"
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
              children: "precise"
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
              children: "ready"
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
              children: "letter"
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
    }), "\\n", jsx(_components.p, {
      children: "Two details that trip people coming from other languages:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "usize"
          }), " is not \\"unsigned int\\"."]
        }), " It is the width of a pointer on the target — 64 bits on\\nmainstream desktops and servers, 32 on most embedded targets, 16 on a few tiny ones. Collection\\nlengths and indexes are ", jsx(_components.code, {
          children: "usize"
        }), ", so crossing into ", jsx(_components.code, {
          children: "u32"
        }), " needs an explicit conversion, and the\\ncompiler will not do it for you."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "char"
          }), " is a Unicode scalar value, not a byte."]
        }), " It is four bytes and can hold ", jsx(_components.code, {
          children: "'🔥'"
        }), ". A\\n", jsx(_components.code, {
          children: "String"
        }), " is UTF-8, so a character is one to four bytes inside it. Chapter 12 covers the\\nconsequences in depth; the short version is that ", jsx(_components.code, {
          children: "s[0]"
        }), " is not a thing in Rust."]
      }), "\\n"]
    }), "\\n", jsx(_components.h3, {
      id: "overflow-on-purpose",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#overflow-on-purpose",
        children: "Overflow, on purpose"
      })
    }), "\\n", jsx(_components.p, {
      children: "Debug builds panic on overflow; release builds wrap. That difference is deliberate — you want to\\nhear about it while testing, and you do not want a branch in production. When wrapping is the\\nintent, say so:"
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
              children: " max"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u8"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "MAX"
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
              children: "max"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "wrapping_add"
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
              children: "));   "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 0"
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
              children: "max"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "checked_add"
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
              children: "));  "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// None"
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
              children: "max"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "saturating_add"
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
              children: ")); "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 255"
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
              children: "value"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "overflowed"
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
              children: " max"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "overflowing_add"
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
              children: "value"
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
              children: "overflowed"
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
              children: ");      "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 0 true"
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
        children: "checked_*"
      }), " returns ", jsx(_components.code, {
        children: "Option"
      }), ", ", jsx(_components.code, {
        children: "overflowing_*"
      }), " returns a tuple with a flag, ", jsx(_components.code, {
        children: "saturating_*"
      }), " clamps,\\nand ", jsx(_components.code, {
        children: "wrapping_*"
      }), " wraps silently. Reaching for the right one is usually clearer than a comment about\\nwhy an operation is safe."]
    }), "\\n", jsx(_components.h3, {
      id: "wrapping-as-a-type-and-byte-order",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#wrapping-as-a-type-and-byte-order",
        children: "Wrapping as a type, and byte order"
      })
    }), "\\n", jsx(_components.p, {
      children: "When a whole value wraps by design (hashes, checksums, counters that allow rollover), the wrapper\\ntypes put that in the type instead of in every call:"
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
              children: "num"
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
              children: "Saturating"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Wrapping"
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
              children: " wrapped"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " Wrapping"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "250_"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "+"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " Wrapping"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "10"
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
              children: " clamped"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " Saturating"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "250_"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u8"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "+"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " Saturating"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "10"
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
              children: "wrapped:?"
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
              children: "clamped:?"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Byte order is explicit: \`to_le_bytes\`/\`from_be_bytes\` name the order."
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
              children: " value"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 0x0102_0304_"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u32"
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
              children: " little"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " value"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "to_le_bytes"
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
              children: " big"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " value"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "to_be_bytes"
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
              children: "little:?"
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
              children: "big:?"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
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
                color: "#E5C07B"
              },
              children: "u32"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from_le_bytes"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "little"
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
              children: ","
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "        u32"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from_be_bytes"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(["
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
              children: "0"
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
              children: "        i16"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "from_be_bytes"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "(["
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
              children: "0xfe"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "])"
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
      children: [jsx(_components.code, {
        children: "Wrapping<T>"
      }), " and ", jsx(_components.code, {
        children: "Saturating<T>"
      }), " implement the arithmetic operators themselves, so a counter that\\nis allowed to roll over never needs a ", jsx(_components.code, {
        children: "wrapping_add"
      }), " call. Byte-order methods are how you serialise\\nwithout guessing at the platform: ", jsx(_components.code, {
        children: "to_le_bytes"
      }), " for protocols and file formats that specify little\\nendian, ", jsx(_components.code, {
        children: "to_ne_bytes"
      }), " only when the bytes never leave the machine."]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "Floats are not ordered",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "f64"
        }), " implements ", jsx(_components.code, {
          children: "PartialOrd"
        }), ", not ", jsx(_components.code, {
          children: "Ord"
        }), ", because ", jsx(_components.code, {
          children: "NaN"
        }), " compares false with everything, including\\nitself. Sorting floats needs ", jsx(_components.code, {
          children: "sort_by(f64::total_cmp)"
        }), ". Comparing them for equality is usually a\\nbug: use an epsilon or, better, integers in a fixed unit — cents, milliseconds, ticks."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "tuples-and-arrays",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#tuples-and-arrays",
        children: "Tuples and arrays"
      })
    }), "\\n", jsx(_components.p, {
      children: "A tuple groups values of different types; an array holds a fixed count of one type."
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
              children: " point"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "f32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "f32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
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
              children: ") "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ("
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
              children: "5"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "-"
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
                color: "#98C379"
              },
              children: "\\"marker\\""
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
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "x"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "y"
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
              children: " point"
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
              children: "// destructuring binding"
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
              children: "x"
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
              children: "y"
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
              children: "label"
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
              children: "point"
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
              children: " samples"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "i16"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "; "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "4"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "] "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "10"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "20"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "30"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "40"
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " zeros"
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
              children: "512"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]; "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 512 bytes, all zero"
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
              children: "samples"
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
              children: "zeros"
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
              children: "samples"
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
              children: "i16"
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
              children: "    // Arrays are Copy when their element type is Copy."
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
              children: " copy"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " samples"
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
              children: "samples"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "], "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "copy"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "["
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]);"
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
      children: ["The tuple ", jsx(_components.code, {
        children: "()"
      }), " is the unit type: what a function returns when it returns nothing, and what a block\\nevaluates to when its last statement ends in a semicolon. Tuples up to twelve elements implement\\n", jsx(_components.code, {
        children: "Debug"
      }), ", ", jsx(_components.code, {
        children: "Clone"
      }), ", and friends; beyond that, patterns still work but the standard traits stop."]
    }), "\\n", jsxs(_components.p, {
      children: ["An array's length is part of its type, so ", jsx(_components.code, {
        children: "[i32; 3]"
      }), " and ", jsx(_components.code, {
        children: "[i32; 4]"
      }), " are different types. That is\\nwhat makes ", jsx(_components.code, {
        children: "[0_u8; 512]"
      }), " free — the size is known, so the whole array can live on the stack. When\\nyou need a runtime-sized sequence, you borrow a ", jsx(_components.em, {
        children: "slice"
      }), ": ", jsx(_components.code, {
        children: "&[u8]"
      }), ", a pointer and a length, covered in\\nchapter 5."]
    }), "\\n", jsx(_components.h2, {
      id: "bindings-mutability-and-shadowing",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#bindings-mutability-and-shadowing",
        children: "Bindings, mutability, and shadowing"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "let"
      }), " binds a ", jsx(_components.em, {
        children: "pattern"
      }), " to a value. Mutability is a property of the binding, not of the type:"]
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
                color: "#D18DE6"
              },
              children: " mut"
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
                color: "#D19A66"
              },
              children: " 0"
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
              children: "    count"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 1"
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
              children: "    count"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 1"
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
              children: "    // Shadowing creates a new binding; the old one stays valid but hidden."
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
              children: " count"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " count"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 10"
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
              children: " count"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: " format!"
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
              children: " total\\""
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
              children: "    // Destructuring with a default via a refutable pattern's cousin."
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
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "first"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "rest"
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
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "1"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", ["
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
                color: "#ABB2BF"
              },
              children: " {"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "first"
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
              children: "rest:?"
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
    }), "\\n", jsxs(_components.p, {
      children: ["Shadowing is not mutation: the previous value is still there, untouched, with its own type. This is\\nwhy you can shadow a ", jsx(_components.code, {
        children: "&str"
      }), " with a parsed ", jsx(_components.code, {
        children: "u32"
      }), " and keep the original around until the borrow ends:"]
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
              children: " input"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"  42  \\""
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
              children: " input"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " input"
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
              children: " input"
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
              children: " input"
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
              children: "\\"number\\""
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
                color: "#EA8B93"
              },
              children: "input"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +"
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
              children: "}"
            })
          })]
        })
      })]
    }), "\\n", jsx(_components.p, {
      children: "That pattern — borrow, trim, parse into a new binding — appears in nearly every Rust program that\\nreads text."
    }), "\\n", jsx(Callout, {
      kind: "note",
      title: "const, static, and let are three different things",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "let"
        }), " is a local binding with a runtime value. ", jsx(_components.code, {
          children: "const"
        }), " is a compile-time constant, inlined at\\neach use and with no guaranteed single address (", jsx(_components.code, {
          children: "&CONST"
        }), " is legal, but it yields a promoted\\ntemporary, not one shared location). ", jsx(_components.code, {
          children: "static"
        }), " is a single global allocation with a fixed address\\nand a ", jsx(_components.code, {
          children: "'static"
        }), " lifetime. Only ", jsx(_components.code, {
          children: "static"
        }), " needs ", jsx(_components.code, {
          children: "unsafe"
        }), " to mutate, and you almost never should;\\nuse ", jsx(_components.code, {
          children: "std::sync::LazyLock"
        }), " for lazily computed globals and atomics or locks for shared state."]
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
              children: "const"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " MAX_ROWS"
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
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 4096"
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
              children: "static"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " GREETING"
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
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"night\\""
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
              children: "8"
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
              children: "MAX_ROWS"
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
              children: "GREETING"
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
                color: "#D19A66"
              },
              children: "TABLE"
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
    }), "\\n", jsx(_components.h2, {
      id: "inference-annotations-and-casts",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#inference-annotations-and-casts",
        children: "Inference, annotations, and casts"
      })
    }), "\\n", jsx(_components.p, {
      children: "Rust infers types locally and never guesses across function boundaries. A function signature is\\nalways written out; inside a body, inference flows from usage."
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // \`parse\` needs to know the target type, and inference stops at \`expect\`."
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
              children: " parsed"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"17\\""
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
              children: "u32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">()"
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
              children: "\\"integer\\""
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
                color: "#EA8B93"
              },
              children: "parsed"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 2"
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
              children: "    // Literals default: f64 for floats, i32 for integers."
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
              children: " fraction"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 3"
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
              children: " /"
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
              children: " explicit"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 3"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "0_"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "f32"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " /"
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
              children: "fraction"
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
              children: "explicit"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Inference flows forward inside one expression chain."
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
              children: " total"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u64"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "1"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "..="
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
              children: "sum"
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
              children: "total"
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
    }), "\\n", jsxs(_components.p, {
      children: ["When inference cannot settle, the compiler says so and asks for one annotation — that is the\\n", jsx(_components.code, {
        children: "type annotations needed"
      }), " error, and the fix is almost always a suffix on a literal or a type on a\\nbinding."]
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "as"
      }), " performs a ", jsx(_components.em, {
        children: "lossy"
      }), " numeric cast: ", jsx(_components.code, {
        children: "300_u16 as u8"
      }), " is 44, silently. Use ", jsx(_components.code, {
        children: "From"
      }), "/", jsx(_components.code, {
        children: "TryFrom"
      }), " when\\nthe conversion must be honest:"]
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
              children: "convert"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "TryFrom"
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
              children: " wide"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u16"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 300"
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
              children: "    let"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " truncated"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " wide"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " as"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u8"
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
              children: "// 44 — wraps"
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
              children: " checked"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u8"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "try_from"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "wide"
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
              children: "// Err(TryFromIntError)"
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
              children: " widened"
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
                color: "#E5C07B"
              },
              children: " u32"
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
                color: "#EA8B93"
              },
              children: "wide"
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
              children: "// infallible, so From"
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
              children: "truncated"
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
              children: "checked:?"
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
              children: "widened"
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
    }), "\\n", jsxs(_components.p, {
      children: ["The rule of thumb: ", jsx(_components.code, {
        children: "as"
      }), " for bit manipulation and FFI boundaries where truncation is the point;\\n", jsx(_components.code, {
        children: "From"
      }), "/", jsx(_components.code, {
        children: "TryFrom"
      }), " everywhere else. ", jsx(_components.code, {
        children: "clippy::cast_possible_truncation"
      }), " exists because the opposite\\nhabit has caused real bugs."]
    }), "\\n", jsx(_components.h2, {
      id: "type-aliases-give-a-type-a-nickname",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#type-aliases-give-a-type-a-nickname",
        children: "Type aliases give a type a nickname"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "type"
      }), " introduces a second name for an existing type. It adds no new type, no constructor, and no\\nchecking — it is a rename the compiler expands."]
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
              children: "HashMap"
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
              children: "type"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " UserId"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " u64"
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
              children: "type"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Table"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " HashMap"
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
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "Vec"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<("
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "UserId"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")>>;"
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
              children: " total_scores"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "table"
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
              children: "Table"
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
              children: " u32"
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
              children: "    table"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "values"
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
              children: "flatten"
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
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "_"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "score"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "|"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " score"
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
              children: "sum"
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
              children: " table"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Table"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " HashMap"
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
              children: "    table"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "insert"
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
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "vec!"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "[("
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
              children: "10"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), ("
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
              children: "25"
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
                color: "#EA8B93"
              },
              children: " id"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " UserId"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 3"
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
                color: "#61AFEF"
              },
              children: "total_scores"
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
              children: "table"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "), "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "id"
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
      children: ["Aliases are for readability: long generic types (", jsx(_components.code, {
        children: "type Table = HashMap<...>"
      }), "), result types\\n(", jsx(_components.code, {
        children: "type Res<T> = Result<T, Box<dyn Error>>"
      }), "), and platform widths (", jsx(_components.code, {
        children: "type Raw = u32"
      }), "). Because they\\nare transparent, an alias does ", jsx(_components.strong, {
        children: "not"
      }), " stop you passing a ", jsx(_components.code, {
        children: "u64"
      }), " where a ", jsx(_components.code, {
        children: "UserId"
      }), " is expected. When\\nthat distinction matters you need a newtype — ", jsx(_components.code, {
        children: "struct UserId(u64)"
      }), " — which is a real type with its\\nown methods and conversions (chapter 9)."]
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
              children: "type"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Bytes"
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
              children: ">;"
            })]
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
              children: " ParseResult"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "T"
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
              children: " Result"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "T"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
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
              children: ">;"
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
              children: " parse_port"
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
              children: " ParseResult"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "<"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "u16"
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
              children: "    text"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // \`Bytes\` is just Vec<u8>: this compiles, and so does \`let raw: Vec<u8> = payload;\`."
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
              children: " payload"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Bytes"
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
              children: "];"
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
              children: " raw"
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
              children: "u8"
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
              children: " payload"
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
              children: "raw"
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
                color: "#61AFEF"
              },
              children: "parse_port"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\" 8080 \\""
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
    }), "\\n", jsx(_components.h2, {
      id: "expressions-all-the-way-down",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#expressions-all-the-way-down",
        children: "Expressions all the way down"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Rust is an expression language. ", jsx(_components.code, {
        children: "if"
      }), ", ", jsx(_components.code, {
        children: "match"
      }), ", blocks, and loops are expressions; only ", jsx(_components.code, {
        children: "let"
      }), ",\\n", jsx(_components.code, {
        children: "fn"
      }), ", ", jsx(_components.code, {
        children: "struct"
      }), ", ", jsx(_components.code, {
        children: "use"
      }), ", and friends are statements."]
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
              children: " classify"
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
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " i32"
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
                color: "#EA8B93"
              },
              children: " value"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " <"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "        \\"negative\\""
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
                color: "#EA8B93"
              },
              children: " value"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "        \\"zero\\""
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
              children: "        \\"positive\\""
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
              children: "    // A block is an expression; its tail has no semicolon."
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
              children: " area"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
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
              children: " width"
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
              children: " height"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 6"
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
              children: "        width"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " *"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " height"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "    };"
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
              children: "    // if branches must agree on a type."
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
              children: " parity"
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
              children: " area"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " %"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 2"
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
              children: " { "
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\"even\\""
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
              children: "\\"odd\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " };"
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
              children: "area"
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
              children: "parity"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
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
                color: "#61AFEF"
              },
              children: "classify"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "-"
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "7"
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
      children: "Two rules follow from this and explain most beginner errors:"
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "A semicolon discards the value."
        }), " ", jsx(_components.code, {
          children: "{ compute(); }"
        }), " has type ", jsx(_components.code, {
          children: "()"
        }), ". If a function's last line is\\n", jsx(_components.code, {
          children: "value;"
        }), " and it claims to return something, you get ", jsx(_components.code, {
          children: "mismatched types: expected X, found ()"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "if"
          }), " without ", jsx(_components.code, {
            children: "else"
          }), " must evaluate to ", jsx(_components.code, {
            children: "()"
          }), "."]
        }), " So ", jsx(_components.code, {
          children: "let x = if cond { 1 };"
        }), " is an error, and\\n", jsx(_components.code, {
          children: "if cond { return; }"
        }), " is fine because ", jsx(_components.code, {
          children: "return"
        }), " diverges."]
      }), "\\n"]
    }), "\\n", jsxs(_components.p, {
      children: ["Diverging expressions have type ", jsx(_components.code, {
        children: "!"
      }), " — ", jsx(_components.code, {
        children: "return"
      }), ", ", jsx(_components.code, {
        children: "break"
      }), ", ", jsx(_components.code, {
        children: "continue"
      }), ", ", jsx(_components.code, {
        children: "panic!"
      }), ", ", jsx(_components.code, {
        children: "unreachable!"
      }), ", and\\n", jsx(_components.code, {
        children: "std::process::exit"
      }), ". Because ", jsx(_components.code, {
        children: "!"
      }), " coerces to any type, ", jsx(_components.code, {
        children: "let n = match key { Some(v) => v, None => return };"
      }), " type-checks: the ", jsx(_components.code, {
        children: "None"
      }), " arm never produces a value."]
    }), "\\n", jsx(_components.h2, {
      id: "string-and-byte-literals",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#string-and-byte-literals",
        children: "String and byte literals"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Rust has one string type in the type system (", jsx(_components.code, {
        children: "str"
      }), ") and several literal syntaxes at the token level.\\nPicking the right one is mostly about escaping:"]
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Escapes work as usual."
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
              children: " quoted"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"she said "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\\\""
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "night"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\\\"\\\\n"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "\\""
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
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Raw strings: no escapes at all. \`r#\\"...\\"#\` allows quotes inside."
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
              children: " windows_path"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " r\\"C:\\\\Nightfall\\\\src\\\\main.rs\\""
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
              children: " json"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " r#\\"{ \\"title\\": \\"Nightfall\\", \\"edition\\": 2024 }\\"#"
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
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Byte string: a &[u8; N], not text. Useful for protocols and magic numbers."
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
              children: " magic"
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
              children: "] "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " b\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\x7f"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "ELF\\""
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
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Raw byte string: no escapes, still bytes."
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
              children: " pattern"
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
              children: "] "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " br#\\"a\\\\d+\\"#"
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
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // Byte literal: a single u8."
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
              children: " newline"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " b"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "'"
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
              children: "{}{"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "windows_path"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "\\\\n"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "json"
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
              children: "quoted"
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
              children: "magic"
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
              children: "pattern"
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
              children: "newline"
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
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Literal"
          }), jsx(_components.th, {
            children: "Type"
          }), jsx(_components.th, {
            children: "Escapes"
          }), jsx(_components.th, {
            children: "Notes"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "\\"text\\""
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "&'static str"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "UTF-8, always valid"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "r\\"text\\""
            }), ", ", jsx(_components.code, {
              children: "r#\\"text\\"#"
            })]
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "&'static str"
            })
          }), jsx(_components.td, {
            children: "no"
          }), jsx(_components.td, {
            children: "for regexes, paths, code"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "b\\"bytes\\""
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "&'static [u8; N]"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "ASCII-only escapes, not text"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "br\\"bytes\\""
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "&'static [u8; N]"
            })
          }), jsx(_components.td, {
            children: "no"
          }), jsx(_components.td, {
            children: "protocol patterns"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "b'x'"
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "u8"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "one byte, not one character"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "'x'"
            })
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "char"
            })
          }), jsx(_components.td, {
            children: "yes"
          }), jsx(_components.td, {
            children: "one Unicode scalar value (4 bytes)"
          })]
        })]
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["The distinction that bites: ", jsx(_components.code, {
        children: "b\\"...\\""
      }), " cannot contain non-ASCII text (", jsx(_components.code, {
        children: "b\\"é\\""
      }), " fails), and a ", jsx(_components.code, {
        children: "char"
      }), "\\nliteral may be more than one byte. Multi-line literals keep their newlines and leading indentation\\nunless you use ", jsx(_components.code, {
        children: "\\\\"
      }), " at the end of a line to continue without one."]
    }), "\\n", jsx(_components.h2, {
      id: "numbers-you-can-print",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#numbers-you-can-print",
        children: "Numbers you can print"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Formatting is part of the language: ", jsx(_components.code, {
        children: "std::fmt"
      }), " is the reason ", jsx(_components.code, {
        children: "println!"
      }), " can validate at compile\\ntime. A few specifiers cover most output:"]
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
              children: " value"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: " 1234"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "5678"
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
              children: "value:.2"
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
              children: ");        "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// 1234.57"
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
              children: "value:>12.2"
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
              children: ");     "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// right aligned, width 12"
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
              children: "value:<12.2"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "|\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");    "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// left aligned, pad on the right"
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
              children: ":08.2"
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
              children: "value"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ");    "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// zero padded"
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
              children: ":x"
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
              children: ":X"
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
              children: ":b"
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
              children: "255"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "255"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "5"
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
              children: "// ff FF 101"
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
              children: ", ("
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
                color: "#98C379"
              },
              children: "\\"two\\""
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "));  "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// Debug for tuples"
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
              children: "value:e"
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
              children: ");         "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "// scientific"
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
        children: "{}"
      }), " is ", jsx(_components.code, {
        children: "Display"
      }), "; ", jsx(_components.code, {
        children: "{:?}"
      }), " is ", jsx(_components.code, {
        children: "Debug"
      }), "; ", jsx(_components.code, {
        children: "{name}"
      }), " captures a local by name, which is why modern Rust\\nreads well with ", jsx(_components.code, {
        children: "println!(\\"{count}\\")"
      }), " instead of ", jsx(_components.code, {
        children: "println!(\\"{}\\", count)"
      }), "."]
    }), "\\n", jsx(_components.h2, {
      id: "the-size-model-in-one-table",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#the-size-model-in-one-table",
        children: "The size model in one table"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Type"
          }), jsx(_components.th, {
            children: "Stored where"
          }), jsx(_components.th, {
            children: "Size"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "i32"
            }), ", ", jsx(_components.code, {
              children: "f64"
            }), ", ", jsx(_components.code, {
              children: "bool"
            }), ", ", jsx(_components.code, {
              children: "char"
            })]
          }), jsx(_components.td, {
            children: "inline"
          }), jsx(_components.td, {
            children: "4, 8, 1, 4 bytes"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "tuple, array, struct"
          }), jsx(_components.td, {
            children: "inline, in declaration order"
          }), jsx(_components.td, {
            children: "sum of fields, padded to alignment"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "&T"
            }), ", ", jsx(_components.code, {
              children: "&mut T"
            })]
          }), jsx(_components.td, {
            children: "inline"
          }), jsx(_components.td, {
            children: "one pointer"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "&str"
            }), ", ", jsx(_components.code, {
              children: "&[T]"
            })]
          }), jsx(_components.td, {
            children: "inline"
          }), jsx(_components.td, {
            children: "pointer + length"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "String"
            }), ", ", jsx(_components.code, {
              children: "Vec<T>"
            })]
          }), jsx(_components.td, {
            children: "handle inline, bytes on the heap"
          }), jsx(_components.td, {
            children: "3 words"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "Box<T>"
            })
          }), jsxs(_components.td, {
            children: ["pointer inline, ", jsx(_components.code, {
              children: "T"
            }), " on the heap"]
          }), jsx(_components.td, {
            children: "1 word"
          })]
        })]
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["The padding column is why field order matters for size — ", jsx(_components.code, {
        children: "struct Pair(bool, u32)"
      }), " is eight bytes,\\nnot five, because ", jsx(_components.code, {
        children: "u32"
      }), " must sit on a four-byte boundary. Chapter 22 uses that fact when squeezing\\nhot structs."]
    }), "\\n", jsxs(Exercise, {
      title: "A hash that wraps",
      children: [jsxs(_components.p, {
        children: ["Write a ", jsx(_components.code, {
          children: "fn fnv1a(bytes: &[u8]) -> u64"
        }), " implementing the 64-bit FNV-1a hash: start at\\n", jsx(_components.code, {
          children: "0xcbf2_9ce4_8422_2325"
        }), ", then for every byte XOR it into the hash and multiply by\\n", jsx(_components.code, {
          children: "0x0000_0100_0000_01b3"
        }), " with wrapping arithmetic. Print the hash of ", jsx(_components.code, {
          children: "b\\"nightfall\\""
        }), " in hex."]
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
                  children: "fn"
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: " fnv1a"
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
                  children: " u64"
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
                    color: "#D18DE6"
                  },
                  children: " mut"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " hash"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 0xcbf2_9ce4_8422_2325_"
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
                  children: "    for"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " byte"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " in"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " bytes"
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
                  children: "        hash"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ^="
                }), jsx(_components.span, {
                  style: {
                    color: "#E5C07B"
                  },
                  children: " u64"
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
                    color: "#56B6C2"
                  },
                  children: "*"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: "byte"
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
                  children: "        hash"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " hash"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: "."
                }), jsx(_components.span, {
                  style: {
                    color: "#61AFEF"
                  },
                  children: "wrapping_mul"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "("
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: "0x0000_0100_0000_01b3"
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
                    color: "#EA8B93"
                  },
                  children: "    hash"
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
                  children: ":016x"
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
                  children: "fnv1a"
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
          children: [jsx(_components.code, {
            children: "wrapping_mul"
          }), " is mandatory: overflow is the algorithm, not an accident. ", jsx(_components.code, {
            children: "u64::from(*byte)"
          }), "\\nwidens without a cast, and ", jsx(_components.code, {
            children: "{:016x}"
          }), " prints lowercase hex padded to sixteen digits."]
        })]
      })]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsx(_components.li, {
          children: "A binding names a place; most values live inline, not on the heap."
        }), "\\n", jsxs(_components.li, {
          children: ["Integers have explicit widths; ", jsx(_components.code, {
            children: "usize"
          }), " is the pointer width and the only index type."]
        }), "\\n", jsxs(_components.li, {
          children: ["Debug builds panic on overflow, release builds wrap; ", jsx(_components.code, {
            children: "checked_*"
          }), " and friends make the intent explicit."]
        }), "\\n", jsx(_components.li, {
          children: "Arrays carry their length in the type, so they are stack-sized; slices are borrowed views."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "let"
          }), " rebinding (shadowing) is not mutation and can change the type."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "if"
          }), ", ", jsx(_components.code, {
            children: "match"
          }), ", and blocks are expressions; a trailing semicolon discards the value."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "as"
          }), " truncates silently. Prefer ", jsx(_components.code, {
            children: "From"
          }), " and ", jsx(_components.code, {
            children: "TryFrom"
          }), " for conversions that must be correct."]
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
};`)(s,{}),l=[{id:`scalars`,text:`Scalars`,depth:2},{id:`overflow-on-purpose`,text:`Overflow, on purpose`,depth:3},{id:`wrapping-as-a-type-and-byte-order`,text:`Wrapping as a type, and byte order`,depth:3},{id:`tuples-and-arrays`,text:`Tuples and arrays`,depth:2},{id:`bindings-mutability-and-shadowing`,text:`Bindings, mutability, and shadowing`,depth:2},{id:`inference-annotations-and-casts`,text:`Inference, annotations, and casts`,depth:2},{id:`type-aliases-give-a-type-a-nickname`,text:`Type aliases give a type a nickname`,depth:2},{id:`expressions-all-the-way-down`,text:`Expressions all the way down`,depth:2},{id:`string-and-byte-literals`,text:`String and byte literals`,depth:2},{id:`numbers-you-can-print`,text:`Numbers you can print`,depth:2},{id:`the-size-model-in-one-table`,text:`The size model in one table`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`en`,slug:`values-and-types`,body:o,untranslated:!1})}export{f as default};