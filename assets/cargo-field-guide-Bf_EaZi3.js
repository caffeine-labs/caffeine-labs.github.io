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
        children: "Cargo is the build system, package manager, test runner, and release tool for Rust. You can use it\\r\\nfor years without touching the manifest. This appendix is the rest of it: the parts that decide\\r\\nwhether a workspace builds in CI, whether a feature combination compiles, and whether a version is\\r\\nactually reproducible."
      })
    }), "\\n", jsx(_components.h2, {
      id: "anatomy-of-a-manifest",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#anatomy-of-a-manifest",
        children: "Anatomy of a manifest"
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
      children: "Facts that decide behaviour:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "edition"
        }), " sets language semantics. It is not the toolchain version; ", jsx(_components.code, {
          children: "rust-version"
        }), " is the minimum\\r\\ncompiler and what ", jsx(_components.code, {
          children: "cargo"
        }), " uses for MSRV-aware resolution."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "default-features = false"
        }), " is how you keep dependency trees small. Feature ", jsx(_components.em, {
          children: "union"
        }), " across the\\r\\ngraph means someone else's feature request turns yours back on — so features must be additive and\\r\\nnever change behaviour in incompatible ways."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "publish = false"
        }), " prevents an accidental release of an internal crate."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "[lints]"
        }), " moved lint configuration from ", jsx(_components.code, {
          children: ".rs"
        }), " attributes into the manifest (1.74+); workspaces can\\r\\ndefine it once and inherit."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "dependencies-with-intent",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#dependencies-with-intent",
        children: "Dependencies with intent"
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
        }), " for crates.io, ", jsx(_components.code, {
          children: "path"
        }), " for local, ", jsx(_components.code, {
          children: "git"
        }), " for forks — and ", jsx(_components.code, {
          children: "rev"
        }), " (a commit) rather than\\r\\n", jsx(_components.code, {
          children: "branch"
        }), ", because branches move and builds should not."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "workspace = true"
        }), " inherits from ", jsx(_components.code, {
          children: "[workspace.dependencies]"
        }), "; that is how a monorepo keeps one\\r\\nversion of ", jsx(_components.code, {
          children: "serde"
        }), " and one feature set."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo tree -d"
        }), " finds duplicated versions; ", jsx(_components.code, {
          children: "cargo update -p serde --precise 1.0.210"
        }), " pins one\\r\\ncrate without touching the rest."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "Cargo.lock"
        }), " belongs in applications (commit it) and in libraries only for CI reproducibility;\\r\\ncrates.io consumers ignore your lockfile."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo vendor"
        }), " + ", jsx(_components.code, {
          children: ".cargo/config.toml"
        }), " (", jsx(_components.code, {
          children: "[source.crates-io] replace-with = \\"vendored-sources\\""
        }), ")\\r\\nmakes an air-gapped build possible; ", jsx(_components.code, {
          children: "--offline"
        }), " fails fast when a dependency is missing."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "workspaces",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#workspaces",
        children: "Workspaces"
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
      children: ["Members inherit with ", jsx(_components.code, {
        children: "edition.workspace = true"
      }), " and ", jsx(_components.code, {
        children: "serde.workspace = true"
      }), ". One lockfile, one\\r\\n", jsx(_components.code, {
        children: "target/"
      }), " directory, one ", jsx(_components.code, {
        children: "cargo test --workspace"
      }), ". ", jsx(_components.code, {
        children: "resolver = \\"3\\""
      }), " is the edition-2024 resolver: it\\r\\nrespects ", jsx(_components.code, {
        children: "rust-version"
      }), " when choosing versions, which prevents a dependency bump from silently\\r\\nraising your MSRV."]
    }), "\\n", jsx(_components.p, {
      children: "Useful workspace commands:"
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Command"
          }), jsx(_components.th, {
            children: "What it answers"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo metadata --format-version 1"
            })
          }), jsx(_components.td, {
            children: "the exact graph, paths, targets, features"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo tree -e features -i serde"
            })
          }), jsx(_components.td, {
            children: "who enables which feature and why"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo test -p nightfall --all-features"
            })
          }), jsx(_components.td, {
            children: "one member, every feature"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo build --workspace --all-targets"
            })
          }), jsx(_components.td, {
            children: "every member, benches and tests included"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo publish --dry-run -p nightfall"
            })
          }), jsx(_components.td, {
            children: "what would actually be uploaded"
          })]
        })]
      })]
    }), "\\n", jsx(_components.h2, {
      id: "build-scripts-env-vars-and-cfg",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#build-scripts-env-vars-and-cfg",
        children: "Build scripts, env vars, and cfg"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["A ", jsx(_components.code, {
        children: "build.rs"
      }), " runs before the crate compiles. It must be fast, deterministic, and must emit\\r\\n", jsx(_components.code, {
        children: "cargo:rerun-if-changed=…"
      }), " lines or Cargo re-runs it on every build."]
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
      children: ["Then ", jsx(_components.code, {
        children: "env!(\\"BUILD_PROFILE\\")"
      }), " is a compile-time constant. Prefer ", jsx(_components.code, {
        children: "cfg!(...)"
      }), " for target decisions\\r\\nand ", jsx(_components.code, {
        children: "option_env!"
      }), " for optional values; both are checked at compile time, so a typo is an error\\r\\nrather than a ", jsx(_components.code, {
        children: "None"
      }), " at runtime."]
    }), "\\n", jsx(_components.h2, {
      id: "testing-and-quality-gates",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#testing-and-quality-gates",
        children: "Testing and quality gates"
      })
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo test"
        }), " runs unit, integration (", jsx(_components.code, {
          children: "tests/"
        }), "), and doc tests. Doc tests are the best\\r\\ndocumentation test you have — keep examples runnable."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo nextest run"
        }), " is a faster runner with per-test processes; use it in CI when you outgrow the\\r\\ndefault harness."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo test --release"
        }), " for timing-sensitive tests; ", jsx(_components.code, {
          children: "cargo test --all-features"
        }), " to catch feature\\r\\ncombinations."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo fmt --check"
        }), ", ", jsx(_components.code, {
          children: "cargo clippy -- -D warnings"
        }), ", ", jsx(_components.code, {
          children: "cargo deny check"
        }), " (licenses, advisories,\\r\\nduplicate versions) are the standard CI gate."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo miri test"
        }), " for the crates that contain ", jsx(_components.code, {
          children: "unsafe"
        }), "."]
      }), "\\n"]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "Profiles are not portable guarantees",
      children: jsxs(_components.p, {
        children: ["Release flags like ", jsx(_components.code, {
          children: "lto"
        }), ", ", jsx(_components.code, {
          children: "codegen-units"
        }), ", and ", jsx(_components.code, {
          children: "panic = \\"abort\\""
        }), " change performance and binary\\r\\nsize, and ", jsx(_components.code, {
          children: "panic = \\"abort\\""
        }), " removes unwinding — a dependency that relies on ", jsx(_components.code, {
          children: "catch_unwind"
        }), " breaks.\\r\\nSet aggressive profiles in binaries, keep libraries conservative, and measure instead of assuming."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "publishing-checklist",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#publishing-checklist",
        children: "Publishing checklist"
      })
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo package --list"
        }), " shows exactly what ships; ", jsx(_components.code, {
          children: "include"
        }), "/", jsx(_components.code, {
          children: "exclude"
        }), " trims it."]
      }), "\\n", jsx(_components.li, {
        children: "Version bump follows semver; a new required trait method is a breaking change unless it has a\\r\\ndefault."
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "README"
        }), ", ", jsx(_components.code, {
          children: "license"
        }), ", ", jsx(_components.code, {
          children: "repository"
        }), ", ", jsx(_components.code, {
          children: "documentation"
        }), " fields are filled — docs.rs renders them."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "cargo publish --dry-run"
        }), " then ", jsx(_components.code, {
          children: "cargo publish"
        }), ". Yanking exists; un-publishing does not."]
      }), "\\n", jsx(_components.li, {
        children: "Tag the release in git and keep the changelog next to the code."
      }), "\\n"]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "edition"
          }), " is language semantics, ", jsx(_components.code, {
            children: "rust-version"
          }), " is MSRV; resolver 3 respects it."]
        }), "\\n", jsxs(_components.li, {
          children: ["Features must be additive; ", jsx(_components.code, {
            children: "default-features = false"
          }), " keeps trees small; ", jsx(_components.code, {
            children: "cargo tree -e features"
          }), "\\r\\nexplains who enabled what."]
        }), "\\n", jsxs(_components.li, {
          children: ["Pin git dependencies by ", jsx(_components.code, {
            children: "rev"
          }), "; commit ", jsx(_components.code, {
            children: "Cargo.lock"
          }), " for applications."]
        }), "\\n", jsx(_components.li, {
          children: "Workspaces share one lockfile, one version per dependency, and one lint configuration."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "build.rs"
          }), " must be deterministic and rerun-aware."]
        }), "\\n", jsxs(_components.li, {
          children: ["CI gate: fmt, clippy ", jsx(_components.code, {
            children: "-D warnings"
          }), ", tests with ", jsx(_components.code, {
            children: "--all-features"
          }), ", ", jsx(_components.code, {
            children: "cargo deny"
          }), ", Miri for ", jsx(_components.code, {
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
};`)(s,{}),l=[{id:`anatomy-of-a-manifest`,text:`Anatomy of a manifest`,depth:2},{id:`dependencies-with-intent`,text:`Dependencies with intent`,depth:2},{id:`workspaces`,text:`Workspaces`,depth:2},{id:`build-scripts-env-vars-and-cfg`,text:`Build scripts, env vars, and cfg`,depth:2},{id:`testing-and-quality-gates`,text:`Testing and quality gates`,depth:2},{id:`publishing-checklist`,text:`Publishing checklist`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`en`,slug:`cargo-field-guide`,body:o,untranslated:!1})}export{f as default};