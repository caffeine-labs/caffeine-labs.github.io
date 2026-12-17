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
        children: "Rust — язык, построенный вокруг обещания: если программа собирается, целые классы ошибок уже\\r\\nисключены. Никакого использования освобождённой памяти, никаких гонок данных, никаких разыменований\\r\\nnull и никакой незаметной инвалидации итераторов. Цена — компилятор просит вас говорить,\\r\\nчто вы имеете в виду: кто чем владеет, как долго это живёт и какой код к этому может обращаться.\\r\\nЭта глава начинает такой разговор."
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Книга рассчитана на ", jsx(_components.strong, {
        children: "Rust 1.100.1"
      }), " и ", jsx(_components.strong, {
        children: "редакцию 2024"
      }), " — текущую языковую базу. Это не обзор\\r\\nвозможностей ради возможностей. Каждая глава строит ту мысленную модель, которой работающий\\r\\nпрограммист на Rust пользуется каждый день, а затем показывает код, который эта модель порождает."]
    }), "\\n", jsx(_components.h2, {
      id: "версия-rust-рассматриваемая-в-этой-книге",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#версия-rust-рассматриваемая-в-этой-книге",
        children: "Версия Rust, рассматриваемая в этой книге"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Rust выпускает новую стабильную версию каждые шесть недель, но язык, на котором вы пишете,\\r\\nопределяется ", jsx(_components.em, {
        children: "редакцией"
      }), ". Редакции позволяют языку исправлять старые ошибки, не ломая старые\\r\\nкрейты: крейт, собранный как 2021, навсегда остаётся с правилами 2021 года, а на новую редакцию вы\\r\\nпереходите, когда сами решите."]
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Редакция 2024"
        }), " стала стабильной в Rust 1.85 и именно её выдаёт сегодня ", jsx(_components.code, {
          children: "cargo new"
        }), ". Она меняет\\r\\nто, как замыкания захватывают переменные, как пишутся ", jsx(_components.code, {
          children: "extern"
        }), "-блоки и ", jsx(_components.code, {
          children: "unsafe"
        }), "-атрибуты, и как\\r\\n", jsx(_components.code, {
          children: "impl Trait"
        }), " захватывает времена жизни."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "1.100.1"
        }), " — это инструменты, под которые написана книга: стабильный релиз Rust 1.100.1 (основная ветка stable), на который ориентирована книга. Сам компилятор, стандартная библиотека и Cargo версионируются вместе, поэтому\\r\\n«Rust 1.100.1» означает все три части."]
      }), "\\n", jsxs(_components.li, {
        children: ["Небольшие точные добавления продолжают появляться: цепочки ", jsx(_components.code, {
          children: "let"
        }), " в ", jsx(_components.code, {
          children: "if"
        }), " и ", jsx(_components.code, {
          children: "while"
        }), " с версии 1.88,\\r\\nасинхронные замыкания с версии 1.85 и ", jsx(_components.code, {
          children: "LazyLock"
        }), " для глобального состояния с версии 1.80. Если\\r\\nвозможность достаточно новая, чтобы это имело значение, книга помечает её прямо в тексте:\\r\\n", jsx(Since, {
          version: "1.88",
          children: "цепочки let"
        }), "."]
      }), "\\n"]
    }), "\\n", jsx(Callout, {
      kind: "deep",
      title: "Почему здесь важны версии",
      children: jsxs(_components.p, {
        children: ["Много материалов по Rust в интернете написано до редакции 2024 и до стабилизации never-типа. Код из\\r\\nпоста на форуме 2018 года может быть правильным для своей редакции и неправильным для вашей — заметнее\\r\\nвсего это проявляется в замыканиях, захватывающих переменные внутри ", jsx(_components.code, {
          children: "if let"
        }), ", в ", jsx(_components.code, {
          children: "unsafe"
        }), "-атрибутах\\r\\nна ", jsx(_components.code, {
          children: "extern"
        }), "-блоках и в захвате времён жизни у ", jsx(_components.code, {
          children: "impl Trait"
        }), ". Доверяйте компилятору и заглядывайте в\\r\\nзаметки о редакции в приложении, когда что-то выглядит странно."]
      })
    }), "\\n", jsx(_components.h2, {
      id: "установка-инструментов",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#установка-инструментов",
        children: "Установка инструментов"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Установка и управление инструментами Rust выполняются с помощью ", jsx(_components.code, {
        children: "rustup"
      }), ": он ставит инструменты, компоненты и цели сборки. Установите его с\\r\\n", jsx(_components.a, {
        href: "https://rustup.rs",
        children: "rustup.rs"
      }), ", затем проверьте части:"]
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
      children: ["Добавьте инструменты, которыми пользуется книга. ", jsx(_components.code, {
        children: "clippy"
      }), " — линтер, ", jsx(_components.code, {
        children: "rustfmt"
      }), " форматирует, а исходники\\r\\nстандартной библиотеки нужны, чтобы нормально работали ", jsx(_components.code, {
        children: "cargo doc"
      }), " и переход к определению:"]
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
      children: ["В Windows хост по умолчанию использует инструменты MSVC, а им нужны средства сборки C++ из Visual\\r\\nStudio. Если не хочется их ставить, подойдут и инструменты GNU:\\r\\n", jsx(_components.code, {
        children: "rustup default stable-x86_64-pc-windows-gnu"
      }), "."]
    }), "\\n", jsxs(_components.p, {
      children: ["Закрепите версию за проектом, добавив в репозиторий ", jsx(_components.code, {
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
      children: ["С этого момента ", jsx(_components.code, {
        children: "cargo"
      }), " в этом каталоге использует ровно эти инструменты — никаких сюрпризов «у меня\\r\\nработает» для коллег и CI."]
    }), "\\n", jsx(_components.h2, {
      id: "самая-маленькая-программа",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#самая-маленькая-программа",
        children: "Самая маленькая программа"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Создайте файл ", jsx(_components.code, {
        children: "hello.rs"
      }), ". В Rust программа начинается с ", jsx(_components.code, {
        children: "fn main"
      }), ", и до неё ничего не выполняется,\\r\\nкроме статической инициализации:"]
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
      children: "Соберите и запустите напрямую:"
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
      children: "Здесь стоит назвать четыре вещи, потому что они остаются верными для любой программы на Rust:"
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "fn main()"
          }), " не принимает аргументов и ничего не возвращает"]
        }), " (технически — ", jsx(_components.code, {
          children: "()"
        }), "). Аргументы\\r\\nприходят из ", jsx(_components.code, {
          children: "std::env::args"
        }), ", а сбой выражается через ", jsx(_components.code, {
          children: "Result"
        }), ", а не через параметр кода выхода."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: [jsx(_components.code, {
            children: "println!"
          }), " — это макрос, а не функция."]
        }), " Восклицательный знак важен: макросы проверяют строку\\r\\nформата на этапе компиляции, поэтому ", jsx(_components.code, {
          children: "println!(\\"{}\\", 1, 2)"
        }), " — ошибка компиляции, а не сюрприз во\\r\\nвремя работы."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Инструкции заканчиваются ", jsx(_components.code, {
            children: ";"
          }), ", выражения — нет."]
        }), " ", jsx(_components.code, {
          children: "println!(...)"
        }), " с точкой с запятой — это\\r\\nинструкция; без неё это было бы выражение типа ", jsx(_components.code, {
          children: "()"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Нет сборщика мусора и нет скрытой обёртки над ", jsx(_components.code, {
            children: "main"
          }), "."]
        }), " Полученный двоичный файл близок к тому,\\r\\nчто вы написали, и скомпонован с небольшой средой выполнения (runtime), которая готовит стек, потоки и обработку паник."]
      }), "\\n"]
    }), "\\n", jsxs(_components.p, {
      children: ["Вызывать ", jsx(_components.code, {
        children: "rustc"
      }), " вручную нормально для одного файла. Настоящие проекты используют Cargo."]
    }), "\\n", jsx(_components.h2, {
      id: "cargo-проекты-а-не-файлы",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#cargo-проекты-а-не-файлы",
        children: "Cargo: проекты, а не файлы"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Cargo — это инструмент Rust для сборки проектов, управления пакетами, запуска тестов и генерации документации.\\r\\nПроект называется ", jsx(_components.em, {
        children: "пакетом"
      }), "; пакет производит одну или несколько ", jsx(_components.em, {
        children: "целей"
      }), " (библиотеку, двоичные\\r\\nфайлы, тесты, бенчмарки, примеры)."]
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
      children: "Созданная структура маленькая и намеренно жёсткая:"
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
              children: "├── Cargo.toml        # манифест: имя, версия, редакция, зависимости"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "├── Cargo.lock        # точные разрешённые версии (для двоичных файлов коммитится)"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "└── src/"
            })
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              children: "    └── main.rs       # точка входа двоичного файла"
            })
          })]
        })
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Редакция живёт в ", jsx(_components.code, {
        children: "Cargo.toml"
      }), ":"]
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
      children: "Четыре команды Cargo закрывают большую часть дня:"
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Команда"
          }), jsx(_components.th, {
            children: "Что делает"
          }), jsx(_components.th, {
            children: "Когда тянуться к ней"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo check"
            })
          }), jsx(_components.td, {
            children: "Проверяет типы без генерации кода"
          }), jsx(_components.td, {
            children: "Самый тесный цикл правок; секунды, а не минуты"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo build"
            })
          }), jsx(_components.td, {
            children: "Собирает и компонует"
          }), jsx(_components.td, {
            children: "Когда нужен двоичный файл"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo run"
            })
          }), jsx(_components.td, {
            children: "Собирает и запускает двоичный файл по умолчанию"
          }), jsx(_components.td, {
            children: "Проверка поведения"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "cargo test"
            })
          }), jsx(_components.td, {
            children: "Собирает и запускает все тестовые цели"
          }), jsx(_components.td, {
            children: "Прежде чем сказать, что всё работает"
          })]
        })]
      })]
    }), "\\n", jsx(Callout, {
      kind: "tip",
      title: "Держите check во внутреннем цикле",
      children: jsxs(_components.p, {
        children: [jsx(_components.code, {
          children: "cargo check"
        }), " полностью пропускает LLVM, поэтому часто в три–десять раз быстрее ", jsx(_components.code, {
          children: "cargo build"
        }), ".\\r\\nЗапускайте его после каждой осмысленной правки; ", jsx(_components.code, {
          children: "cargo build"
        }), " оставьте на случай, когда результат\\r\\nдействительно нужно выполнить."]
      })
    }), "\\n", jsx(_components.p, {
      children: "Профили меняют генерацию кода, не трогая исходники. Сначала важны два:"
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
              children: "   # только для двоичных файлов, которые не ловят паники"
            })]
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Профиль ", jsx(_components.code, {
        children: "dev"
      }), " собирается быстро и работает медленно; ", jsx(_components.code, {
        children: "release"
      }), " собирается медленно и работает быстро.\\r\\n", jsx(_components.code, {
        children: "cargo run --release"
      }), " — единственный способ что-то измерять по производительности. Никогда не\\r\\nзамеряйте отладочную сборку."]
    }), "\\n", jsx(_components.h2, {
      id: "что-на-самом-деле-делает-компилятор",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#что-на-самом-деле-делает-компилятор",
        children: "Что на самом деле делает компилятор"
      })
    }), "\\n", jsx(_components.p, {
      children: "Гарантии Rust — не магия и не проверка во время выполнения. Это результат конвейера, который\\r\\nотказывается генерировать код, когда инвариант не доказан."
    }), "\\n", jsx(Figure, {
      caption: "Путь от исходника к двоичному файлу. Проверка заимствований идёт в середине конвейера, на MIR, после того как проверка типов уже отбросила большинство бессмыслицы.",
      children: jsx(RustcPipeline, {})
    }), "\\n", jsx(_components.p, {
      children: "Три детали на этой картинке стоит запомнить:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Мономорфизация и встраивание происходят до генерации кода."
        }), " Обобщённый код не медленнее от того,\\r\\nчто он обобщённый: он компилируется для каждого конкретного типа, а затем оптимизируется как\\r\\nнаписанный руками."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Проверка заимствований работает на MIR"
        }), " — промежуточном представлении, где поток управления\\r\\nявный. Поэтому она рассуждает об интервалах использования, а не о порядке строк."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Cargo — тонкий драйвер."
        }), " Он разрешает зависимости, решает, что устарело, и вызывает ", jsx(_components.code, {
          children: "rustc"
        }), " с\\r\\nнужными флагами. Скрытой виртуальной машины сборки нет."]
      }), "\\n"]
    }), "\\n", jsx(_components.h2, {
      id: "первая-настоящая-программа",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#первая-настоящая-программа",
        children: "Первая настоящая программа"
      })
    }), "\\n", jsxs(_components.p, {
      children: ["Hello world подтверждает, что инструменты на месте. Вот программа, которая упражняет те части языка,\\r\\nкоторыми вы будете пользоваться постоянно: ", jsx(_components.code, {
        children: "HashMap"
      }), ", entry API, итераторы, сортировку и\\r\\nформатирование."]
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
      children: "Перечитайте программу в терминах владения — ведь именно это делает компилятор:"
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "text"
        }), " — это ", jsx(_components.code, {
          children: "&str"
        }), ", заимствованный взгляд на строковый литерал, встроенный в исполняемый файл. Никто\\r\\nне владеет выделением памяти; байты лежат в памяти только для чтения."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "counts"
        }), " владеет своей таблицей, а ключи — это ", jsx(_components.code, {
          children: "&str"
        }), ", заимствующие из ", jsx(_components.code, {
          children: "text"
        }), ". Это законно, потому\\r\\nчто ", jsx(_components.code, {
          children: "text"
        }), " живёт дольше ", jsx(_components.code, {
          children: "counts"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "counts.entry(word).or_insert(0)"
        }), " возвращает ", jsx(_components.code, {
          children: "&mut u32"
        }), " внутрь словаря. ", jsx(_components.code, {
          children: "*"
        }), " разыменовывает его, чтобы\\r\\n", jsx(_components.code, {
          children: "+= 1"
        }), " записывал через ссылку."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.code, {
          children: "counts.into_iter()"
        }), " потребляет словарь, перемещая ключи и счётчики в вектор. После этой строки\\r\\n", jsx(_components.code, {
          children: "counts"
        }), " использовать нельзя — компилятор это обеспечивает."]
      }), "\\n"]
    }), "\\n", jsx(_components.p, {
      children: "Ничего из этого не было аннотировано. Компилятор вывел каждое время жизни и каждое перемещение.\\r\\nБольшая часть кода на Rust выглядит так же: владение присутствует, но становится видимым, только когда\\r\\nчто-то идёт не так."
    }), "\\n", jsx(_components.h2, {
      id: "как-получить-помощь-от-инструментов",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#как-получить-помощь-от-инструментов",
        children: "Как получить помощь от инструментов"
      })
    }), "\\n", jsx(_components.p, {
      children: "Две команды заменяют удивительно большую часть поиска в интернете:"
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
              children: "# ваш крейт и все зависимости, локально"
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
              children: "# стандартная библиотека, без сети"
            })]
          })]
        })
      })
    }), "\\n", jsx(_components.p, {
      children: "Когда ошибка непонятна, попросите компилятор объяснить её:"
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
      children: ["Текст ", jsx(_components.code, {
        children: "--explain"
      }), " — то же содержимое, на которое компилятор ссылается в диагностике, только с\\r\\nпримерами. Обычно он лучше случайного поста в блоге, потому что версионируется вместе с вашими\\r\\nинструментами."]
    }), "\\n", jsx(Callout, {
      kind: "warn",
      title: "Rust из буфера обмена часто устаревший",
      children: jsxs(_components.p, {
        children: ["Код, написанный для Rust 2018, обычно компилируется, но идиомы изменились: ", jsx(_components.code, {
          children: "dyn Trait"
        }), " вместо\\r\\nпросто ", jsx(_components.code, {
          children: "Trait"
        }), " в позиции типа, ", jsx(_components.code, {
          children: "impl Trait"
        }), " в позиции аргумента, ", jsx(_components.code, {
          children: "let ... else"
        }), ", цепочки ", jsx(_components.code, {
          children: "let"
        }), ",\\r\\nnever-тип. Если фрагмент использует ", jsx(_components.code, {
          children: "extern { }"
        }), " без ", jsx(_components.code, {
          children: "unsafe"
        }), " или ", jsx(_components.code, {
          children: "#[no_mangle]"
        }), " без\\r\\n", jsx(_components.code, {
          children: "#[unsafe(no_mangle)]"
        }), ", он старше редакции 2024."]
      })
    }), "\\n", jsxs(Exercise, {
      title: "Таблица температур",
      children: [jsxs(_components.p, {
        children: ["Создайте новый двоичный пакет и напечатайте небольшую таблицу перевода градусов Цельсия в\\r\\nФаренгейты для ", jsx(_components.code, {
          children: "[0, 10, 20, 30, 37]"
        }), ". Используйте цикл ", jsx(_components.code, {
          children: "for"
        }), " по массиву, форматируйте каждую строку\\r\\nс двумя знаками после запятой и выровняйте колонки описателями ширины."]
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
          children: ["Описатель ", jsx(_components.code, {
            children: "{:>8.1}"
          }), " означает «по правому краю, ширина 8, один знак после запятой». Второй\\r\\n", jsx(_components.code, {
            children: "println!"
          }), " использует ", jsx(_components.code, {
            children: "{:->8}"
          }), " — заполнить ", jsx(_components.code, {
            children: "-"
          }), ", выровнять вправо, ширина 8 — чтобы нарисовать\\r\\nлинию."]
        })]
      })]
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsx(_components.li, {
          children: "База — Rust 1.100.1 и редакция 2024; редакции включаются по желанию и постоянны для крейта."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "rustup"
          }), " управляет инструментами и компонентами; закрепляйте их в ", jsx(_components.code, {
            children: "rust-toolchain.toml"
          }), "."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "cargo new"
          }), ", ", jsx(_components.code, {
            children: "cargo check"
          }), ", ", jsx(_components.code, {
            children: "cargo run"
          }), " и ", jsx(_components.code, {
            children: "cargo test"
          }), " покрывают ежедневный цикл."]
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "cargo check"
          }), " даёт самую быструю обратную связь; ", jsx(_components.code, {
            children: "--release"
          }), " — единственная честная сборка для\\r\\nизмерений."]
        }), "\\n", jsx(_components.li, {
          children: "Проверка заимствований работает на MIR после проверки типов — её гарантии ничего не стоят во время\\r\\nвыполнения."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "rustc --explain E####"
          }), " и ", jsx(_components.code, {
            children: "cargo doc --open"
          }), " отвечают на большинство вопросов без сети."]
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
};`)(s,{}),l=[{id:`версия-rust-рассматриваемая-в-этой-книге`,text:`Версия Rust, рассматриваемая в этой книге`,depth:2},{id:`установка-инструментов`,text:`Установка инструментов`,depth:2},{id:`самая-маленькая-программа`,text:`Самая маленькая программа`,depth:2},{id:`cargo-проекты-а-не-файлы`,text:`Cargo: проекты, а не файлы`,depth:2},{id:`что-на-самом-деле-делает-компилятор`,text:`Что на самом деле делает компилятор`,depth:2},{id:`первая-настоящая-программа`,text:`Первая настоящая программа`,depth:2},{id:`как-получить-помощь-от-инструментов`,text:`Как получить помощь от инструментов`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`ru`,slug:`getting-started`,body:o,untranslated:!1})}export{f as default};