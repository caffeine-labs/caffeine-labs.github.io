import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{ht as t}from"./routing-DRcpCK2o.js";import{i as n,n as r,r as i,t as a}from"./chapter-page-BUpX0mqy.js";var o=e({default:()=>d,frontmatter:()=>u,headings:()=>l}),s={jsx:i,jsxs:n,Fragment:r},c=Function(`__solidJsx`,`__solidWeb`,`const Fragment = __solidJsx.Fragment;
const jsx = __solidJsx.jsx;
const jsxs = __solidJsx.jsxs;
const palette = {
  ink: "#1a1a1a",
  panel: "rgba(255,255,255,0.03)",
  panelStrong: "rgba(255,255,255,0.055)",
  line: "rgba(255,255,255,0.14)",
  lineSoft: "rgba(255,255,255,0.075)",
  text: "#e7e2da",
  dim: "#b0aaa0",
  faint: "#8a857b",
  ember: "#f1d24a",
  emberSoft: "#f7e08a",
  steel: "#b4c2d4",
  steelSoft: "#ccd6e3",
  mint: "#a3cfa0",
  gold: "#e8d6bd",
  rose: "#e07a68",
  violet: "#c3aede",
  white: "#faf7f2"
};
function toneColor(tone = "neutral") {
  switch (tone) {
    case "ember":
      return palette.ember;
    case "steel":
      return palette.steel;
    case "mint":
      return palette.mint;
    case "gold":
      return palette.gold;
    case "rose":
      return palette.rose;
    case "violet":
      return palette.violet;
    default:
      return palette.dim;
  }
}
const monoFamily = "var(--font-jetbrains)";
const sansFamily = "var(--font-inter)";
function Frame({children, width = 640, height = 300, label}) {
  return jsx("svg", {
    viewBox: \`0 0 \${width} \${height}\`,
    role: "img",
    "aria-label": label,
    style: {
      overflow: "visible"
    },
    children
  });
}
function Label({x, y, children, tone = "dim", size = 10, mono = true, anchor = "start", weight = 500, italic = false, letterSpacing}) {
  return jsx("text", {
    x,
    y,
    fill: tone === "dim" ? palette.dim : tone === "faint" ? palette.faint : tone === "text" ? palette.text : toneColor(tone),
    fontSize: size,
    fontFamily: mono ? monoFamily : sansFamily,
    textAnchor: anchor,
    fontWeight: weight,
    fontStyle: italic ? "italic" : void 0,
    letterSpacing,
    "font-variant-numeric": "tabular-nums",
    children
  });
}
const stages = [{
  phase: "Source",
  artifact: "main.rs + deps",
  tone: "steel"
}, {
  phase: "Parse",
  artifact: "AST",
  tone: "steel"
}, {
  phase: "Expand & resolve",
  artifact: "HIR",
  tone: "steel"
}, {
  phase: "Type check",
  artifact: "typed HIR",
  tone: "gold"
}, {
  phase: "Lower",
  artifact: "MIR",
  tone: "gold"
}, {
  phase: "Borrow check",
  artifact: "proven MIR",
  tone: "rose"
}, {
  phase: "Optimise",
  artifact: "optimised MIR",
  tone: "ember"
}, {
  phase: "Codegen & link",
  artifact: "binary",
  tone: "mint"
}];
const TOP = 46;
const ROW = 42;
const GAP = 11;
const WIDTH = 640;
const HEIGHT = TOP + stages.length * ROW + (stages.length - 1) * GAP + 18;
function RustcPipeline() {
  return jsxs(Frame, {
    width: WIDTH,
    height: HEIGHT,
    label: "The rustc pipeline: source, parsing, name resolution, type checking, MIR generation, borrow checking, optimisation, and code generation",
    children: [jsx(Label, {
      x: 14,
      y: 24,
      tone: "text",
      size: 10,
      mono: false,
      weight: 600,
      letterSpacing: "0.18em",
      children: "RUSTC"
    }), jsx(Label, {
      x: WIDTH - 14,
      y: 24,
      tone: "faint",
      size: 9.5,
      anchor: "end",
      letterSpacing: "0.08em",
      children: "one compilation · eight stages"
    }), jsx("line", {
      x1: 14,
      y1: 32,
      x2: WIDTH - 14,
      y2: 32,
      stroke: palette.lineSoft,
      "stroke-width": 1
    }), stages.map((stage, index) => {
      const y = TOP + index * (ROW + GAP);
      const color = toneColor(stage.tone);
      return jsxs("g", {
        children: [jsx("rect", {
          x: 14,
          y,
          width: WIDTH - 28,
          height: ROW,
          rx: 8,
          fill: palette.panel,
          stroke: palette.lineSoft
        }), jsx("rect", {
          x: 14,
          y: y + 10,
          width: 2.5,
          height: ROW - 20,
          rx: 1.25,
          fill: color,
          opacity: .7
        }), jsx("text", {
          x: 28,
          y: y + ROW / 2 + 3.5,
          fill: palette.faint,
          "font-size": 9.5,
          "font-family": "var(--font-jetbrains)",
          "font-variant-numeric": "tabular-nums",
          children: String(index + 1).padStart(2, "0")
        }), jsx("text", {
          x: 56,
          y: y + ROW / 2 + 4,
          fill: palette.text,
          "font-size": 12.5,
          "font-weight": 520,
          "font-family": "var(--font-inter)",
          "letter-spacing": "-0.005em",
          children: stage.phase
        }), jsx("text", {
          x: WIDTH - 30,
          y: y + ROW / 2 + 3.5,
          fill: palette.dim,
          "font-size": 9.5,
          "font-family": "var(--font-jetbrains)",
          "text-anchor": "end",
          children: stage.artifact
        }), index < stages.length - 1 ? jsxs("g", {
          children: [jsx("line", {
            x1: WIDTH / 2,
            y1: y + ROW + 1,
            x2: WIDTH / 2,
            y2: y + ROW + GAP - 1,
            stroke: palette.lineSoft,
            "stroke-width": 1
          }), jsx("path", {
            d: \`M\${WIDTH / 2 - 4} \${y + ROW + GAP - 5} L\${WIDTH / 2} \${y + ROW + GAP - 1} L\${WIDTH / 2 + 4} \${y + ROW + GAP - 5}\`,
            fill: "none",
            stroke: palette.faint,
            "stroke-width": 1.25,
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })]
        }) : null]
      });
    })]
  });
}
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
  }, {Callout, Exercise, Figure, KeyPoints, Lede, Reveal, Since} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!Exercise) _missingMdxReference("Exercise", true);
  if (!Figure) _missingMdxReference("Figure", true);
  if (!KeyPoints) _missingMdxReference("KeyPoints", true);
  if (!Lede) _missingMdxReference("Lede", true);
  if (!Reveal) _missingMdxReference("Reveal", true);
  if (!Since) _missingMdxReference("Since", true);
  return jsxs(Fragment, {
    children: [jsx(Lede, {
      children: jsx(_components.p, {
        children: "Rust is a language built around a promise: if your program compiles, whole classes of bugs are\\r\\nalready gone. No use-after-free, no data races, no null dereferences, no iterator invalidated\\r\\nbehind your back. The price is that the compiler asks you to say what you mean — about who owns\\r\\nwhat, how long it lives, and which code may touch it. This chapter gets that conversation\\r\\nstarted."
      })
    }), "\\n", jsxs(_components.p, {
      children: ["This book targets ", jsx(_components.strong, {
        children: "Rust 1.100.1"
      }), " on the ", jsx(_components.strong, {
        children: "2024 edition"
      }), ", the current language baseline. It is not\\r\\na tour of features for their own sake. Each chapter builds the mental model a working Rust\\r\\nprogrammer uses daily, then shows the code that model produces."]
    }), "\\n", jsx(_components.h2, {
      id: "the-release-you-are-reading",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#the-release-you-are-reading",
        children: "The release you are reading"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Rust ships a new stable release every six weeks, but the language you write is governed by an\\r\\n", jsx(_components.em, {
        children: "edition"
      }), ". Editions let the language fix old mistakes without breaking old crates: a crate compiled\\r\\nas 2021 keeps 2021 rules forever, and you move to a new edition when you decide to."]
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Edition 2024"
        }), " became stable in Rust 1.85 and is what ", jsx(_components.code, {
          children: "cargo new"
        }), " gives you today. It changes\\r\\nhow closures capture, how ", jsx(_components.code, {
          children: "extern"
        }), " blocks and ", jsx(_components.code, {
          children: "unsafe"
        }), " attributes are written, and how ", jsx(_components.code, {
          children: "impl Trait"
        }), " captures lifetimes."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "1.100.1"
        }), " is the toolchain this book is written against: the Rust 1.100.1 stable release (main stable line).\\r\\nstabilisation window. The underlying compiler, standard library, and Cargo are all versioned\\r\\ntogether, so \\"Rust 1.100.1\\" means all three."]
      }), "\\n", jsxs(_components.li, {
        children: ["Small, sharp additions keep landing: ", jsx(_components.code, {
          children: "let"
        }), " chains in ", jsx(_components.code, {
          children: "if"
        }), " and ", jsx(_components.code, {
          children: "while"
        }), " in 1.88, async closures in\\r\\n1.85, and ", jsx(_components.code, {
          children: "LazyLock"
        }), " for global state in 1.80. Where a feature is new enough to matter, this book\\r\\nmarks it inline: ", jsx(Since, {
          version: "1.88",
          children: "let chains"
        }), "."]
      }), "\\n"]
    }), "\\n", jsx(Callout, {
      kind: "deep",
      title: "Why versions matter here",
      children: jsxs(_components.p, {
        children: ["A lot of Rust material online was written before Edition 2024 and before the never type was\\r\\nstable. Code you copy from a 2018-era forum post may be correct for its edition and wrong for\\r\\nyours — most visibly around closures capturing in ", jsx(_components.code, {
          children: "if let"
        }), ", ", jsx(_components.code, {
          children: "unsafe"
        }), " attributes on ", jsx(_components.code, {
          children: "extern"
        }), "\\r\\nblocks, and ", jsx(_components.code, {
          children: "impl Trait"
        }), " lifetime capture. Trust the compiler, and read the edition notes in the\\r\\nappendix when something looks strange."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "install-the-toolchain",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#install-the-toolchain",
        children: "Install the toolchain"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Everything in Rust is managed by ", jsx(_components.code, {
        children: "rustup"
      }), ", which installs toolchains, components, and targets.\\r\\nInstall it from ", jsx(_components.a, {
        href: "https://rustup.rs",
        children: "rustup.rs"
      }), ", then confirm the pieces:"]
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
              children: " rustup show"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "Default host: x86_64-pc-windows-msvc"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "rustup home:  C:\\\\Users\\\\you\\\\.rustup"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "stable-x86_64-pc-windows-msvc (default)"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "rustc 1.100.1 (6181cc4f0 2026-11-28)"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Add the tools this book uses. ", jsx(_components.code, {
        children: "clippy"
      }), " is the linter, ", jsx(_components.code, {
        children: "rustfmt"
      }), " formats, and the standard library\\r\\nsource makes ", jsx(_components.code, {
        children: "cargo doc"
      }), " and \\"go to definition\\" work properly:"]
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "console",
        "data-theme": "one-dark-pro",
        children: jsx(_components.code, {
          "data-language": "console",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: jsxs(_components.span, {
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
              children: " rustup component add clippy rustfmt rust-src"
            })]
          })
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["On Windows the default host uses the MSVC toolchain, which needs the Visual Studio C++ build tools.\\r\\nIf you would rather not install them, the GNU toolchain works too:\\r\\n", jsx(_components.code, {
        children: "rustup default stable-x86_64-pc-windows-gnu"
      }), "."]
    }), "\\n", jsxs(_components.p, {
      children: ["Pin the version for a project by committing a ", jsx(_components.code, {
        children: "rust-toolchain.toml"
      }), ":"]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "toml",
        "data-theme": "one-dark-pro",
        children: "rust-toolchain.toml"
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
              children: "[toolchain]"
            })
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "channel"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"stable\\""
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "components"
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
              children: "\\"clippy\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"rustfmt\\""
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ","
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"rust-src\\""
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
      children: ["From now on, ", jsx(_components.code, {
        children: "cargo"
      }), " in that directory uses exactly that toolchain — no \\"works on my machine\\"\\r\\nsurprises for teammates or CI."]
    }), "\\n", jsx(_components.h2, {
      id: "the-smallest-program",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#the-smallest-program",
        children: "The smallest program"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Create a file called ", jsx(_components.code, {
        children: "hello.rs"
      }), ". In Rust, a program starts at ", jsx(_components.code, {
        children: "fn main"
      }), ", and nothing runs before it\\r\\nexcept static initialisation:"]
    }), "\\n", jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "rust",
        "data-theme": "one-dark-pro",
        children: "hello.rs"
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
              children: "\\"Hello, night.\\""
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
      children: "Compile and run it directly:"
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
              children: " rustc hello.rs"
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
              children: " ./hello"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "Hello, night."
            })
          })]
        })
      })
    }), "\\n", jsx(_components.p, {
      children: "Four things are worth naming, because they stay true for every Rust program you will write:"
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "fn main()"
          }), " takes no arguments and returns nothing"]
        }), " (technically ", jsx(_components.code, {
          children: "()"
        }), "). Arguments come from\\r\\n", jsx(_components.code, {
          children: "std::env::args"
        }), ", and failure is expressed through ", jsx(_components.code, {
          children: "Result"
        }), ", not an exit code parameter."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "println!"
          }), " is a macro, not a function."]
        }), " The ", jsx(_components.code, {
          children: "!"
        }), " matters: macros can check format strings at\\r\\ncompile time, which is why ", jsx(_components.code, {
          children: "println!(\\"{}\\", 1, 2)"
        }), " is an error rather than a runtime surprise."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Statements end in ", jsx(_components.code, {
            children: ";"
          }), ", expressions do not."]
        }), " ", jsx(_components.code, {
          children: "println!(...)"
        }), " with a semicolon is a statement;\\r\\nwithout it, it would be an expression of type ", jsx(_components.code, {
          children: "()"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["There is no garbage collector and no hidden ", jsx(_components.code, {
            children: "main"
          }), " wrapper."]
        }), " The binary you get is close to\\r\\nwhat you wrote, linked against a small runtime that sets up the stack, threads, and panic\\r\\nhandling."]
      }), "\\n"]
    }), "\\n", jsxs(_components.p, {
      children: ["Calling ", jsx(_components.code, {
        children: "rustc"
      }), " by hand is fine for one file. Real projects use Cargo."]
    }), "\\n", jsx(_components.h2, {
      id: "cargo-projects-not-files",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#cargo-projects-not-files",
        children: "Cargo: projects, not files"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Cargo is Rust's build tool, package manager, test runner, and documentation generator. A project is\\r\\ncalled a ", jsx(_components.em, {
        children: "package"
      }), "; a package produces one or more ", jsx(_components.em, {
        children: "targets"
      }), " (a library, binaries, tests,\\r\\nbenchmarks, examples)."]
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
              children: " cargo new nightfall --bin"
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
              children: " cd nightfall"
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
              children: " cargo run"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "   Compiling nightfall v0.1.0"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "    Finished \`dev\` profile [unoptimized + debuginfo] target(s)"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "     Running \`target/debug/nightfall\`"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "Hello, world!"
            })
          })]
        })
      })
    }), "\\n", jsx(_components.p, {
      children: "The generated layout is small and opinionated:"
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
              children: "├── Cargo.toml        # manifest: name, version, edition, dependencies"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "├── Cargo.lock        # exact resolved versions (commit this for binaries)"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "└── src/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "    └── main.rs       # the binary's entry point"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "Cargo.toml"
      }), " is where the edition lives:"]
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
              children: " \\"0.1.0\\""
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
          })]
        })
      })]
    }), "\\n", jsx(_components.p, {
      children: "Four Cargo commands cover most of the day:"
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Command"
          }), jsx(_components.th, {
            children: "What it does"
          }), jsx(_components.th, {
            children: "When to reach for it"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo check"
            })
          }), jsx(_components.td, {
            children: "Type-checks without code generation"
          }), jsx(_components.td, {
            children: "The tightest edit loop; seconds, not minutes"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo build"
            })
          }), jsx(_components.td, {
            children: "Compiles and links"
          }), jsx(_components.td, {
            children: "When you need a binary"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo run"
            })
          }), jsx(_components.td, {
            children: "Builds and runs the default binary"
          }), jsx(_components.td, {
            children: "Trying behaviour"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo test"
            })
          }), jsx(_components.td, {
            children: "Builds and runs every test target"
          }), jsx(_components.td, {
            children: "Before you claim it works"
          })]
        })]
      })]
    }), "\\n", jsx(Callout, {
      kind: "tip",
      title: "Use check in the inner loop",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "cargo check"
        }), " skips LLVM entirely, so it is often three to ten times faster than ", jsx(_components.code, {
          children: "cargo build"
        }), ".\\r\\nRun it after every meaningful edit; save ", jsx(_components.code, {
          children: "cargo build"
        }), " for when you actually want to execute\\r\\nsomething."]
      })
    }), "\\n", jsx(_components.p, {
      children: "Profiles change code generation without touching your source. The two that matter at first:"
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
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "   # only for binaries that do not catch panics"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["The ", jsx(_components.code, {
        children: "dev"
      }), " profile compiles fast and runs slow; ", jsx(_components.code, {
        children: "release"
      }), " compiles slow and runs fast. ", jsx(_components.code, {
        children: "cargo run --release"
      }), " is how you measure anything performance-related. Never benchmark a debug build."]
    }), "\\n", jsx(_components.h2, {
      id: "what-the-compiler-actually-does",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#what-the-compiler-actually-does",
        children: "What the compiler actually does"
      })
    }), "\\n", jsx(_components.p, {
      children: "Rust's guarantees are not magic and they are not a runtime check. They are the product of a\\r\\npipeline that refuses to emit code when an invariant cannot be proven."
    }), "\\n", jsx(Figure, {
      caption: "The path from source to binary. Borrow checking happens in the middle of the pipeline, on MIR, after type checking has already rejected most nonsense.",
      children: jsx(RustcPipeline, {})
    }), "\\n", jsx(_components.p, {
      children: "Three details in that picture are worth remembering:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Monomorphisation and inlining happen before codegen."
        }), " Generic code is not slower because it is\\r\\ngeneric; it is compiled once per concrete type, then optimised like hand-written code."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "The borrow checker runs on MIR"
        }), " — a mid-level representation where control flow is explicit.\\r\\nThat is why it can reason about intervals of use rather than the order of lines."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Cargo is a thin driver."
        }), " It resolves dependencies, decides what is stale, and invokes ", jsx(_components.code, {
          children: "rustc"
        }), "\\r\\nwith the right flags. There is no hidden build VM."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "a-first-real-program",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#a-first-real-program",
        children: "A first real program"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Hello world proves the toolchain. Here is something that exercises the parts of the language you\\r\\nwill actually use: a ", jsx(_components.code, {
        children: "HashMap"
      }), ", an entry API, iterators, sorting, and formatting."]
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
          "data-line-numbers": "",
          "data-language": "rust",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          "data-line-numbers-max-digits": "2",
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
              children: " text"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " ="
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: " \\"the night is long the night is dark the dark is kind\\""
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " counts"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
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
                color: "#D18DE6"
              },
              children: "    for"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " word"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " in"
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
              children: "split_whitespace"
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
                color: "#56B6C2"
              },
              children: "        *"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "counts"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "entry"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "word"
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
              children: "or_insert"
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
              children: "+="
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " rows"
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
              children: "<("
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
              children: ")> "
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " counts"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "into_iter"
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
              children: "();"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    rows"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "sort_by"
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
                color: "#56B6C2"
              },
              children: "|"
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
                color: "#61AFEF"
              },
              children: "cmp"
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
              children: "left"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#D19A66"
              },
              children: "1"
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
              children: "then"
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
              children: "cmp"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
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
                color: "#D19A66"
              },
              children: "0"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ")));"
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
                color: "#ABB2BF"
              },
              children: " ("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "word"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ", "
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
                color: "#D18DE6"
              },
              children: "in"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " rows"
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
              children: "{"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "count:>3"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "}"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "  {"
            }), jsx(_components.span, {
              style: {
                color: "#98C379"
              },
              children: "word"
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
              children: " cargo run --quiet"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "  3  the"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "  2  dark"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "  2  night"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "  1  is"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "  1  kind"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "  1  long"
            })
          })]
        })
      })
    }), "\\n", jsx(_components.p, {
      children: "Read the program again in terms of ownership, because that is what the compiler is doing:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "text"
        }), " is a ", jsx(_components.code, {
          children: "&str"
        }), " — a borrowed view into a string literal baked into the binary. Nobody owns an\\r\\nallocation; the bytes live in read-only memory."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "counts"
        }), " owns its table, and the keys are ", jsx(_components.code, {
          children: "&str"
        }), " borrowing from ", jsx(_components.code, {
          children: "text"
        }), ". That is legal because\\r\\n", jsx(_components.code, {
          children: "text"
        }), " outlives ", jsx(_components.code, {
          children: "counts"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "counts.entry(word).or_insert(0)"
        }), " hands back a ", jsx(_components.code, {
          children: "&mut u32"
        }), " into the map. The ", jsx(_components.code, {
          children: "*"
        }), " dereferences it so\\r\\n", jsx(_components.code, {
          children: "+= 1"
        }), " writes through the reference."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "counts.into_iter()"
        }), " consumes the map, moving its keys and counts into a vector. After that line,\\r\\n", jsx(_components.code, {
          children: "counts"
        }), " cannot be used — the compiler enforces it."]
      }), "\\n"]
    }), "\\n", jsx(_components.p, {
      children: "None of that was annotated. The compiler inferred every lifetime and every move. Most Rust code\\r\\nlooks like this: ownership is present, but only becomes visible when something goes wrong."
    }), "\\n", jsx(_components.h2, {
      id: "getting-help-from-the-toolchain",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#getting-help-from-the-toolchain",
        children: "Getting help from the toolchain"
      })
    }), "\\n", jsx(_components.p, {
      children: "Two commands replace a surprising amount of web searching:"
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
              children: " cargo doc --open          "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# your crate + every dependency, locally"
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
              children: " rustup doc --std          "
            }), jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "# the standard library, offline"
            })]
          })]
        })
      })
    }), "\\n", jsx(_components.p, {
      children: "When an error confuses you, ask the compiler to explain it:"
    }), "\\n", jsx(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "console",
        "data-theme": "one-dark-pro",
        children: jsx(_components.code, {
          "data-language": "console",
          "data-theme": "one-dark-pro",
          style: {
            display: "grid"
          },
          children: jsxs(_components.span, {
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
              children: " rustc --explain E0382"
            })]
          })
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["The ", jsx(_components.code, {
        children: "--explain"
      }), " text is the same content the compiler links in diagnostics, with examples. It is\\r\\nusually better than a random blog post, because it is versioned with your toolchain."]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "Clipboard Rust is often stale Rust",
      children: jsxs(_components.p, {
        children: ["Code written for Rust 2018 will usually compile, but idioms changed: ", jsx(_components.code, {
          children: "dyn Trait"
        }), " instead of bare\\r\\n", jsx(_components.code, {
          children: "Trait"
        }), " in type position, ", jsx(_components.code, {
          children: "impl Trait"
        }), " in argument position, ", jsx(_components.code, {
          children: "let ... else"
        }), ", ", jsx(_components.code, {
          children: "let"
        }), " chains, the\\r\\nnever type. If a snippet uses ", jsx(_components.code, {
          children: "extern { }"
        }), " without ", jsx(_components.code, {
          children: "unsafe"
        }), ", or ", jsx(_components.code, {
          children: "#[no_mangle]"
        }), " without\\r\\n", jsx(_components.code, {
          children: "#[unsafe(no_mangle)]"
        }), ", it predates Edition 2024."]
      })
    }), "\\n", jsxs(Exercise, {
      title: "Build a temperature table",
      children: [jsxs(_components.p, {
        children: ["Create a new binary package and print a small table converting Celsius to Fahrenheit for\\r\\n", jsx(_components.code, {
          children: "[0, 10, 20, 30, 37]"
        }), ". Use a ", jsx(_components.code, {
          children: "for"
        }), " loop over an array, format each row with two decimal places,\\r\\nand make the columns line up with width specifiers."]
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
                  children: " samples"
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
                  children: "0"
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
                  children: "f64"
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
                  children: "20"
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
                  children: "30"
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
                  children: "37"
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
                  children: "];"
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
                  children: ":>8"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "}"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "  {"
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: ":>8"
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
                    color: "#98C379"
                  },
                  children: "\\"Celsius\\""
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"Fahrenheit\\""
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
                  children: ":->8"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "}"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "  {"
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: ":->8"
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
                    color: "#98C379"
                  },
                  children: "\\"\\""
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: ", "
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "\\"\\""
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
                  children: "    for"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " celsius"
                }), jsx(_components.span, {
                  style: {
                    color: "#D18DE6"
                  },
                  children: " in"
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " samples"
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
                  children: " fahrenheit"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " ="
                }), jsx(_components.span, {
                  style: {
                    color: "#EA8B93"
                  },
                  children: " celsius"
                }), jsx(_components.span, {
                  style: {
                    color: "#56B6C2"
                  },
                  children: " *"
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 9"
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
                  children: " 5"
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
                  children: " +"
                }), jsx(_components.span, {
                  style: {
                    color: "#D19A66"
                  },
                  children: " 32"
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
                  children: "{"
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "celsius:>8.1"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "}"
                }), jsx(_components.span, {
                  style: {
                    color: "#ABB2BF"
                  },
                  children: "  {"
                }), jsx(_components.span, {
                  style: {
                    color: "#98C379"
                  },
                  children: "fahrenheit:>8.2"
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
        }), jsxs(_components.p, {
          children: ["The ", jsx(_components.code, {
            children: "{:>8.1}"
          }), " specifier means \\"right-aligned, width 8, one decimal\\". The second ", jsx(_components.code, {
            children: "println!"
          }), "\\r\\nuses ", jsx(_components.code, {
            children: "{:->8}"
          }), " — fill with ", jsx(_components.code, {
            children: "-"
          }), ", align right, width 8 — to draw the rule."]
        })]
      })]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsx(_components.li, {
          children: "Rust 1.100.1 on Edition 2024 is the baseline; editions are opt-in and permanent per crate."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "rustup"
          }), " manages toolchains and components; pin them with ", jsx(_components.code, {
            children: "rust-toolchain.toml"
          }), "."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "cargo new"
          }), ", ", jsx(_components.code, {
            children: "cargo check"
          }), ", ", jsx(_components.code, {
            children: "cargo run"
          }), ", and ", jsx(_components.code, {
            children: "cargo test"
          }), " cover the daily loop."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "cargo check"
          }), " is the fastest feedback; ", jsx(_components.code, {
            children: "--release"
          }), " is the only honest build for measurements."]
        }), "\\n", jsx(_components.li, {
          children: "The borrow checker runs on MIR, after type checking — its guarantees cost nothing at runtime."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "rustc --explain E####"
          }), " and ", jsx(_components.code, {
            children: "cargo doc --open"
          }), " answer most questions offline."]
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
};`)(s,{}),l=[{id:`the-release-you-are-reading`,text:`The release you are reading`,depth:2},{id:`install-the-toolchain`,text:`Install the toolchain`,depth:2},{id:`the-smallest-program`,text:`The smallest program`,depth:2},{id:`cargo-projects-not-files`,text:`Cargo: projects, not files`,depth:2},{id:`what-the-compiler-actually-does`,text:`What the compiler actually does`,depth:2},{id:`a-first-real-program`,text:`A first real program`,depth:2},{id:`getting-help-from-the-toolchain`,text:`Getting help from the toolchain`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`en`,slug:`getting-started`,body:o,untranslated:!1})}export{f as default};