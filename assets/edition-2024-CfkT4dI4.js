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
        children: "Editions are opt-in dialects of one language: same compiler, same MIR, same crates.io. Rust 2024\\r\\n(1.85+) is a small edition with three kinds of change — drop scopes that now match reading order,\\r\\ncapture and pattern rules tightened, and unsafe that has to say what it is. This appendix is the\\r\\nmigration as it actually goes: what the compiler complains about, in what order, and what each\\r\\ncomplaint means."
      })
    }), "\\n", jsx(_components.h2, {
      id: "what-an-edition-is",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#what-an-edition-is",
        children: "What an edition is"
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "edition"
      }), " in ", jsx(_components.code, {
        children: "Cargo.toml"
      }), " selects semantics for ", jsx(_components.strong, {
        children: "one crate"
      }), ". Dependencies keep their own edition;\\r\\nthey interoperate because everything lowers to the same internal representation. That makes the\\r\\nmigration a local decision, and it makes a careless one a breaking change for ", jsx(_components.em, {
        children: "your"
      }), " users: raising\\r\\n", jsx(_components.code, {
        children: "rust-version"
      }), " and ", jsx(_components.code, {
        children: "edition"
      }), " together cuts off anyone on an older toolchain."]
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
        }), " is not the toolchain version. ", jsx(_components.code, {
          children: "rustc 1.100.1"
        }), " compiles 2015, 2018, 2021 and 2024 code."]
      }), "\\n", jsxs(_components.li, {
        children: ["Edition 2024 requires 1.85. Bumping it is a semver-minor change for an application and a\\r\\nsemver-major one for a library whose ", jsx(_components.code, {
          children: "rust-version"
        }), " nobody pinned."]
      }), "\\n", jsxs(_components.li, {
        children: ["Virtual workspaces do ", jsx(_components.strong, {
          children: "not"
        }), " inherit the resolver from a member: set ", jsx(_components.code, {
          children: "resolver = \\"3\\""
        }), " in\\r\\n", jsx(_components.code, {
          children: "[workspace]"
        }), " explicitly."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "the-migration-in-order",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#the-migration-in-order",
        children: "The migration, in order"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Run the whole thing on the old edition first. ", jsx(_components.code, {
        children: "cargo fix --edition"
      }), " writes code that compiles under\\r\\n", jsx(_components.em, {
        children: "both"
      }), " editions, so every step below is reversible until the last one."]
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo update"
        }), " — proc-macros and build scripts from other crates must know about the edition."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo fix --edition"
        }), " — applies the ", jsx(_components.code, {
          children: "rust-2024-compatibility"
        }), " lint group (still on 2021)."]
      }), "\\n", jsxs(_components.li, {
        children: ["Edit ", jsx(_components.code, {
          children: "Cargo.toml"
        }), ": ", jsx(_components.code, {
          children: "edition = \\"2024\\""
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo build --workspace --all-targets"
        }), " and ", jsx(_components.code, {
          children: "cargo test --all-features"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo clippy -- -D warnings"
        }), ", then ", jsx(_components.code, {
          children: "cargo fmt"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: ["Review the two lints ", jsx(_components.code, {
          children: "cargo fix"
        }), " will ", jsx(_components.em, {
          children: "not"
        }), " rewrite for you: ", jsx(_components.code, {
          children: "if_let_rescope"
        }), " and\\r\\n", jsx(_components.code, {
          children: "tail_expr_drop_order"
        }), ". Both are about destruction order, and both need a human decision."]
      }), "\\n"]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "The automated fixes stop short of semantics",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "cargo fix"
        }), " preserves behaviour, so it rewrites ", jsx(_components.code, {
          children: "if let"
        }), " into ", jsx(_components.code, {
          children: "match"
        }), " to keep the old temporary\\r\\nlifetime. That is often the opposite of what you want: the new shorter lifetime is usually the\\r\\nbug fix. Read every rewritten ", jsx(_components.code, {
          children: "if let"
        }), " and revert the ones where dropping earlier is correct."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "drop-scopes-now-match-reading-order",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#drop-scopes-now-match-reading-order",
        children: "Drop scopes now match reading order"
      })
    }), "\\n", jsx(_components.p, {
      children: "Two changes, both about temporaries living longer than the code that created them."
    }), "\\n", jsxs(_components.p, {
      children: [jsxs(_components.strong, {
        children: [jsx(_components.code, {
          children: "if let"
        }), " scrutinee."]
      }), " Temporaries from the scrutinee are dropped before the ", jsx(_components.code, {
        children: "else"
      }), " branch runs.\\r\\nThe classic case is a lock held across its own failure path, which used to deadlock:"]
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
        children: "Tail expressions."
      }), " A temporary in the final expression of a block, function, or closure is\\r\\ndropped before the block's locals instead of after them:"]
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
      children: "The narrowing cuts the other way too. A block whose tail is a reference to a temporary no longer\\r\\nextends that temporary past the block:"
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
      children: ["If you genuinely relied on the old, longer lifetime, ", jsx(_components.code, {
        children: "match"
      }), " still extends the scrutinee to the end\\r\\nof the statement — the rewrite ", jsx(_components.code, {
        children: "cargo fix"
      }), " proposes is exactly that, and it is correct when you need\\r\\nthe guard alive."]
    }), "\\n", jsx(_components.h2, {
      id: "impl-trait-captures-every-lifetime-in-scope",
      children: jsxs(_components.a, {
        className: "heading-anchor",
        href: "#impl-trait-captures-every-lifetime-in-scope",
        children: [jsx(_components.code, {
          children: "impl Trait"
        }), " captures every lifetime in scope"]
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Before 2024, a return-position ", jsx(_components.code, {
        children: "impl Trait"
      }), " only captured generic lifetimes that appeared in its\\r\\nbounds. Now it captures ", jsx(_components.strong, {
        children: "all"
      }), " in-scope lifetimes and type parameters, matching what ", jsx(_components.code, {
        children: "async fn"
      }), " and\\r\\ntrait-impl methods already did. Code that returned an opaque type and then demanded ", jsx(_components.code, {
        children: "'static"
      }), " breaks:"]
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
      children: "Two repairs, and the choice is an API decision:"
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
      }), " (1.82+) is precise capturing: ", jsx(_components.code, {
        children: "use<>"
      }), " captures nothing, ", jsx(_components.code, {
        children: "use<'a, T>"
      }), " names exactly what\\r\\nthe hidden type may mention. It replaces the old ", jsx(_components.code, {
        children: "Captures<...>"
      }), " and ", jsx(_components.code, {
        children: "T: 'a"
      }), " tricks and works on\\r\\nevery edition, so it is also the safe intermediate step while dependencies catch up."]
    }), "\\n", jsx(Callout, {
      kind: "tip",
      title: "When over-capture is the right answer",
      children: jsxs(_components.p, {
        children: ["Over-capturing is only a problem if the opaque type must outlive the borrows. For an iterator or\\r\\nfuture that genuinely reads from the input, capturing the lifetime is what you want — do not add\\r\\n", jsx(_components.code, {
          children: "use<>"
        }), " reflexively. The ", jsx(_components.code, {
          children: "impl_trait_overcaptures"
        }), " lint flags the cases; decide each one."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "patterns-explicit-or-ergonomic--not-both",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#patterns-explicit-or-ergonomic--not-both",
        children: "Patterns: explicit, or ergonomic — not both"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["2024 forbids mixing match ergonomics with explicit binding modes. When the default binding mode is\\r\\nnot ", jsx(_components.code, {
        children: "move"
      }), " (that is, when the pattern already skipped a reference), you may not write ", jsx(_components.code, {
        children: "mut"
      }), ", ", jsx(_components.code, {
        children: "ref"
      }), ",\\r\\n", jsx(_components.code, {
        children: "ref mut"
      }), ", ", jsx(_components.code, {
        children: "&"
      }), " or ", jsx(_components.code, {
        children: "&mut"
      }), "."]
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "2021 (accepted)"
          }), jsx(_components.th, {
            children: "2024"
          }), jsx(_components.th, {
            children: "Why"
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
            }), " silently reset the binding mode to ", jsx(_components.code, {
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
            }), " was redundant — ergonomics already borrowed"]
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
            children: ["one ", jsx(_components.code, {
              children: "&"
            }), " removed two layers of reference"]
          })]
        })]
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["The rule is mechanical: either write every reference in the pattern, or write none of them. Nothing\\r\\nabout the resulting types changes — the migration lint (", jsx(_components.code, {
        children: "rust_2024_incompatible_pat"
      }), ") rewrites to the\\r\\nfully explicit form, so the code keeps compiling identically on both editions."]
    }), "\\n", jsx(_components.h2, {
      id: "unsafe-has-to-be-visible",
      children: jsxs(_components.a, {
        className: "heading-anchor",
        href: "#unsafe-has-to-be-visible",
        children: [jsx(_components.code, {
          children: "unsafe"
        }), " has to be visible"]
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Four separate tightenings, all pushing the same way: the keyword marks the ", jsx(_components.em, {
        children: "operation"
      }), ", not the\\r\\nfunction or file around it."]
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
      }), " warns by default in 2024 (deny it in new code), and ", jsx(_components.code, {
        children: "no_mangle"
      }), ",\\r\\n", jsx(_components.code, {
        children: "export_name"
      }), " and ", jsx(_components.code, {
        children: "link_section"
      }), " must be written as ", jsx(_components.code, {
        children: "#[unsafe(...)]"
      }), ". The point is auditability: a\\r\\nsignature no longer implies that the entire body is trusted."]
    }), "\\n", jsxs(_components.p, {
      children: [jsxs(_components.strong, {
        children: [jsx(_components.code, {
          children: "static mut"
        }), " references are denied."]
      }), " ", jsx(_components.code, {
        children: "static_mut_refs"
      }), " becomes ", jsx(_components.code, {
        children: "deny"
      }), ", because taking ", jsx(_components.code, {
        children: "&X"
      }), " on a\\r\\n", jsx(_components.code, {
        children: "static mut"
      }), " is instant undefined behaviour even when never read. Use the abstraction that fits:"]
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
      children: ["For FFI, hand out raw pointers instead of references — ", jsx(_components.code, {
        children: "&raw const STATE"
      }), " / ", jsx(_components.code, {
        children: "&raw mut STATE"
      }), " — and\\r\\nconvert to a reference only at the narrowest possible point."]
    }), "\\n", jsxs(_components.p, {
      children: [jsxs(_components.strong, {
        children: [jsx(_components.code, {
          children: "std::env::set_var"
        }), " and ", jsx(_components.code, {
          children: "remove_var"
        }), " are unsafe in 2024."]
      }), " On some platforms the environment is\\r\\nnot thread-safe to mutate. The compiler cannot check it, so the obligation moves to you: call them\\r\\nbefore spawning threads, or better, pass configuration explicitly."]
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
      id: "the-small-renames-and-reservations",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#the-small-renames-and-reservations",
        children: "The small renames and reservations"
      })
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "gen"
          }), " is reserved."]
        }), " A function, module, or variable named ", jsx(_components.code, {
          children: "gen"
        }), " needs ", jsx(_components.code, {
          children: "r#gen"
        }), ". The lint\\r\\n(", jsx(_components.code, {
          children: "keyword_idents_2024"
        }), ") rewrites call sites automatically."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Guarded strings are reserved."
        }), " ", jsx(_components.code, {
          children: "#\\"text\\"#"
        }), " without a prefix, and any run of two or more ", jsx(_components.code, {
          children: "#"
        }), ", are\\r\\nnow reserved tokens. Insert a space or use ", jsx(_components.code, {
          children: "r#\\"text\\"#"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Missing macro fragment specifiers are an error."
        }), " ", jsx(_components.code, {
          children: "($x:)"
        }), " was a warning; it must be ", jsx(_components.code, {
          children: "($x:expr)"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "expr"
          }), " matches more."]
        }), " ", jsx(_components.code, {
          children: "$x:expr"
        }), " now matches ", jsx(_components.code, {
          children: "const { .. }"
        }), " and ", jsx(_components.code, {
          children: "_"
        }), " expressions. ", jsx(_components.code, {
          children: "expr_2021"
        }), "\\r\\nexists for macros whose rule order depends on the old behaviour."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "Box<[T]>::into_iter()"
          }), " yields ", jsx(_components.code, {
            children: "T"
          }), "."]
        }), " It used to auto-deref to ", jsx(_components.code, {
          children: "&[T]"
        }), " and yield ", jsx(_components.code, {
          children: "&T"
        }), ". Use\\r\\n", jsx(_components.code, {
          children: ".iter()"
        }), " to keep references."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Prelude gains ", jsx(_components.code, {
            children: "Future"
          }), " and ", jsx(_components.code, {
            children: "IntoFuture"
          }), "."]
        }), " Only affects crates with their own ", jsx(_components.code, {
          children: "poll"
        }), "/", jsx(_components.code, {
          children: "into_future"
        }), "\\r\\nmethods in scope; qualify the call."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Cargo keys are single-spelling:"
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
        }), ". Workspace\\r\\n", jsx(_components.code, {
          children: "default-features"
        }), " inheritance follows the same rule."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "let"
          }), " chains are available"]
        }), " (", jsx(_components.code, {
          children: "if let Some(a) = x && let Some(b) = y"
        }), "), enabled by the new\\r\\n", jsx(_components.code, {
          children: "if let"
        }), " scoping."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "symptom-to-cause",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#symptom-to-cause",
        children: "Symptom to cause"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "What you see"
          }), jsx(_components.th, {
            children: "Cause"
          }), jsx(_components.th, {
            children: "Fix"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: "Deadlock disappeared, or a guard now drops earlier"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "if let"
            }), " rescoping"]
          }), jsxs(_components.td, {
            children: ["keep it, or rewrite as ", jsx(_components.code, {
              children: "match"
            }), " to restore the long lifetime"]
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "E0597"
            }), "/", jsx(_components.code, {
              children: "E0716"
            }), " on a block that used to compile"]
          }), jsx(_components.td, {
            children: "tail-expression temporaries narrowed"
          }), jsx(_components.td, {
            children: "bind the expression to a local"
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: ["Lifetime error on a function returning ", jsx(_components.code, {
              children: "impl Trait"
            })]
          }), jsx(_components.td, {
            children: "implicit lifetime capture"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "+ use<>"
            }), ", or stop borrowing the input"]
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: ["\\"binding modifiers may only be written when the default binding mode is ", jsx(_components.code, {
              children: "move"
            }), "\\""]
          }), jsx(_components.td, {
            children: "mixed ergonomics"
          }), jsx(_components.td, {
            children: "make the pattern fully explicit"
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
            children: "unsafe attributes"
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
            children: ["reference to a ", jsx(_components.code, {
              children: "static mut"
            })]
          }), jsxs(_components.td, {
            children: ["atomics, ", jsx(_components.code, {
              children: "Mutex"
            }), ", ", jsx(_components.code, {
              children: "OnceLock"
            }), ", or ", jsx(_components.code, {
              children: "&raw"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "set_var"
            }), " needs ", jsx(_components.code, {
              children: "unsafe"
            })]
          }), jsx(_components.td, {
            children: "2024 std change"
          }), jsx(_components.td, {
            children: "prove single-threaded, or stop mutating env"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "expected identifier, found keyword gen"
            })
          }), jsx(_components.td, {
            children: "reserved keyword"
          }), jsx(_components.td, {
            children: jsx(_components.code, {
              children: "r#gen"
            })
          })]
        })]
      })]
    }), "\\n", jsx(_components.h2, {
      id: "checklist-before-you-ship-the-bump",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#checklist-before-you-ship-the-bump",
        children: "Checklist before you ship the bump"
      })
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsx(_components.li, {
        children: "Editions are per crate: migrate leaves first, then the workspace root, one commit each."
      }), "\\n", jsxs(_components.li, {
        children: ["Doc tests are not touched by ", jsx(_components.code, {
          children: "cargo fix"
        }), ". Run ", jsx(_components.code, {
          children: "cargo test"
        }), " and fix examples by hand."]
      }), "\\n", jsx(_components.li, {
        children: "Build scripts and proc-macros generate source: check generated code against the new rules."
      }), "\\n", jsxs(_components.li, {
        children: ["Grep for ", jsx(_components.code, {
          children: "static mut"
        }), ", ", jsx(_components.code, {
          children: "no_mangle"
        }), ", ", jsx(_components.code, {
          children: "extern \\"C\\" {"
        }), ", and ", jsx(_components.code, {
          children: "env::set_var"
        }), " — that is the unsafe\\r\\nmigration list, and it is short."]
      }), "\\n", jsxs(_components.li, {
        children: ["Keep ", jsx(_components.code, {
          children: "rust-version"
        }), " honest and let resolver 3 enforce it; add a CI job on that exact version."]
      }), "\\n", jsxs(_components.li, {
        children: ["Do not add ", jsx(_components.code, {
          children: "use<>"
        }), " where the lifetime is genuinely needed; over-capturing is safe, under-capturing\\r\\nis an API promise you cannot keep."]
      }), "\\n"]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsx(_components.li, {
          children: "An edition is per-crate semantics, not a toolchain; crates of different editions link fine."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "cargo fix --edition"
          }), " on the old edition first; it preserves behaviour, so review its ", jsx(_components.code, {
            children: "if let"
          }), " →\\r\\n", jsx(_components.code, {
            children: "match"
          }), " rewrites instead of accepting them blindly."]
        }), "\\n", jsxs(_components.li, {
          children: ["Temporaries now drop in reading order: ", jsx(_components.code, {
            children: "if let"
          }), " scrutinees before ", jsx(_components.code, {
            children: "else"
          }), ", tail expressions before\\r\\nlocals. Most of this edition's \\"new compile errors\\" are borrows that used to outlive their block."]
        }), "\\n", jsxs(_components.li, {
          children: ["Return-position ", jsx(_components.code, {
            children: "impl Trait"
          }), " captures every in-scope lifetime; ", jsx(_components.code, {
            children: "use<>"
          }), " opts out, and that choice is\\r\\npart of the function's API."]
        }), "\\n", jsxs(_components.li, {
          children: ["Patterns are either fully explicit or fully ergonomic — no ", jsx(_components.code, {
            children: "mut"
          }), "/", jsx(_components.code, {
            children: "ref"
          }), "/", jsx(_components.code, {
            children: "&"
          }), " in the ergonomic path."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "unsafe"
          }), " is now attached to extern blocks, four attributes, unsafe-fn bodies, and ", jsx(_components.code, {
            children: "static mut"
          }), "\\r\\nreferences; ", jsx(_components.code, {
            children: "std::env::set_var"
          }), " joins the list."]
        }), "\\n", jsxs(_components.li, {
          children: ["Cargo: ", jsx(_components.code, {
            children: "edition = \\"2024\\""
          }), " implies resolver 3, which respects ", jsx(_components.code, {
            children: "rust-version"
          }), "; old key spellings are\\r\\ngone."]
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
};`)(s,{}),l=[{id:`what-an-edition-is`,text:`What an edition is`,depth:2},{id:`the-migration-in-order`,text:`The migration, in order`,depth:2},{id:`drop-scopes-now-match-reading-order`,text:`Drop scopes now match reading order`,depth:2},{id:`impl-trait-captures-every-lifetime-in-scope`,text:`impl Trait captures every lifetime in scope`,depth:2},{id:`patterns-explicit-or-ergonomic--not-both`,text:`Patterns: explicit, or ergonomic — not both`,depth:2},{id:`unsafe-has-to-be-visible`,text:`unsafe has to be visible`,depth:2},{id:`the-small-renames-and-reservations`,text:`The small renames and reservations`,depth:2},{id:`symptom-to-cause`,text:`Symptom to cause`,depth:2},{id:`checklist-before-you-ship-the-bump`,text:`Checklist before you ship the bump`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`en`,slug:`edition-2024`,body:o,untranslated:!1})}export{f as default};