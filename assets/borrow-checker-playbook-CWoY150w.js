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
        children: "Ошибки анализатора заимствований редко связаны только с самим заимствованием. Они про дизайн, в котором одно значение стало\\r\\nотвечать сразу за два времени жизни. Это приложение сопоставляет коды, с которыми вы реально\\r\\nвстретитесь, с формой решения, которая их убирает."
      })
    }), "\\n", jsx(_components.h2, {
      id: "читайте-диагностику-в-три-шага",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#читайте-диагностику-в-три-шага",
        children: "Читайте диагностику в три шага"
      })
    }), "\\n", jsxs(_components.ol, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Какое значение"
        }), " перемещается, заимствуется или живёт недостаточно долго? Основной span\\r\\nуказывает на ", jsx(_components.em, {
          children: "использование"
        }), "."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Какое заимствование"
        }), " конфликтует? Строки ", jsx(_components.code, {
          children: "note:"
        }), " называют раннее заимствование и его область."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Конфликт действительно нужен?"
        }), " Обычно исправление меняет владение, а не синтаксис."]
      }), "\\n"]
    }), "\\n", jsx(_components.p, {
      children: "Предложение компилятора («consider cloning», «consider borrowing here») — это локальная заплатка.\\r\\nОна компилируется; но может спрятать проблему дизайна. Принимайте его только когда клон и правда\\r\\nдешёвый, а значение и правда должно иметь двух владельцев."
    }), "\\n", jsx(_components.h2, {
      id: "таблица",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#таблица",
        children: "Таблица"
      })
    }), "\\n", jsxs(_components.table, {
      children: [jsx(_components.thead, {
        children: jsxs(_components.tr, {
          children: [jsx(_components.th, {
            children: "Код"
          }), jsx(_components.th, {
            children: "Значение"
          }), jsx(_components.th, {
            children: "Обычная причина"
          }), jsx(_components.th, {
            children: "Форма исправления"
          })]
        })
      }), jsxs(_components.tbody, {
        children: [jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0382"
            })
          }), jsx(_components.td, {
            children: "использование перемещённого значения"
          }), jsx(_components.td, {
            children: "передано по значению, потом использовано снова"
          }), jsx(_components.td, {
            children: "заимствовать вместо перемещения или вернуть значение"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0505"
            })
          }), jsx(_components.td, {
            children: "нельзя переместить, пока заимствовано"
          }), jsx(_components.td, {
            children: "перемещение во время активного заимствования"
          }), jsxs(_components.td, {
            children: ["сначала закончить заимствование; ", jsx(_components.code, {
              children: "mem::take"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0502"
            })
          }), jsx(_components.td, {
            children: "нельзя заимствовать как изменяемое, уже есть неизменяемое заимствование"
          }), jsx(_components.td, {
            children: "read guard живёт через запись"
          }), jsx(_components.td, {
            children: "укоротить область чтения; разбить структуру"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0499"
            })
          }), jsx(_components.td, {
            children: "два изменяемых заимствования"
          }), jsxs(_components.td, {
            children: ["два ", jsx(_components.code, {
              children: "&mut"
            }), " одновременно"]
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "split_at_mut"
            }), ", индекс или последовательные блоки"]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0506"
            })
          }), jsx(_components.td, {
            children: "нельзя присвоить, пока заимствовано"
          }), jsx(_components.td, {
            children: "присваивание инвалидирует заимствование"
          }), jsx(_components.td, {
            children: "сначала вычислить, потом присвоить"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0515"
            })
          }), jsx(_components.td, {
            children: "возврат ссылки на локальное значение"
          }), jsxs(_components.td, {
            children: ["возврат ", jsx(_components.code, {
              children: "&local"
            })]
          }), jsx(_components.td, {
            children: "вернуть владеющее значение или принять буфер параметром"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0597"
            })
          }), jsx(_components.td, {
            children: "заимствованное значение живёт недостаточно долго"
          }), jsx(_components.td, {
            children: "владелец уничтожен слишком рано"
          }), jsx(_components.td, {
            children: "поднять владельца выше или хранить значение"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0716"
            })
          }), jsx(_components.td, {
            children: "временное значение уничтожено, пока заимствовано"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "&make_string()"
            }), " привязано к ", jsx(_components.code, {
              children: "let"
            })]
          }), jsx(_components.td, {
            children: "сначала привязать временное значение к имени"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0106"
            })
          }), jsx(_components.td, {
            children: "не указано время жизни"
          }), jsx(_components.td, {
            children: "неоднозначное заимствование в выводе"
          }), jsx(_components.td, {
            children: "назвать время жизни или вернуть владеющее значение"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0507"
            })
          }), jsx(_components.td, {
            children: "нельзя переместить из заимствованного содержимого"
          }), jsxs(_components.td, {
            children: ["перемещение ", jsx(_components.code, {
              children: "*borrowed"
            })]
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "clone"
            }), ", ", jsx(_components.code, {
              children: "mem::take"
            }), " или сопоставление по ссылке"]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0596"
            })
          }), jsx(_components.td, {
            children: "нельзя заимствовать как изменяемое"
          }), jsxs(_components.td, {
            children: ["метод ", jsx(_components.code, {
              children: "&self"
            }), " пытается изменить"]
          }), jsxs(_components.td, {
            children: ["принять ", jsx(_components.code, {
              children: "&mut self"
            }), " или использовать внутреннюю изменяемость"]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0277"
            })
          }), jsx(_components.td, {
            children: "ограничение трейта не выполнено"
          }), jsxs(_components.td, {
            children: ["у ", jsx(_components.code, {
              children: "T"
            }), " нет ", jsx(_components.code, {
              children: "Clone"
            }), "/", jsx(_components.code, {
              children: "Send"
            }), "/", jsx(_components.code, {
              children: "Display"
            })]
          }), jsx(_components.td, {
            children: "добавить ограничение или изменить тип"
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0599"
            })
          }), jsx(_components.td, {
            children: "метод не найден"
          }), jsx(_components.td, {
            children: "трейт не в области видимости, неверный autoref"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "use"
            }), " трейта; проверить получатель ", jsx(_components.code, {
              children: "&"
            }), "/", jsx(_components.code, {
              children: "&mut"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0308"
            })
          }), jsx(_components.td, {
            children: "несовпадение типов"
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "&str"
            }), " против ", jsx(_components.code, {
              children: "String"
            }), ", ", jsx(_components.code, {
              children: "&T"
            }), " против ", jsx(_components.code, {
              children: "T"
            })]
          }), jsxs(_components.td, {
            children: [jsx(_components.code, {
              children: "as_str()"
            }), ", ", jsx(_components.code, {
              children: "to_owned()"
            }), ", ", jsx(_components.code, {
              children: "&*value"
            })]
          })]
        }), jsxs(_components.tr, {
          children: [jsx(_components.td, {
            children: jsx(_components.code, {
              children: "E0433"
            })
          }), jsx(_components.td, {
            children: "неразрешённый путь"
          }), jsx(_components.td, {
            children: "нет крейта или пути модуля"
          }), jsxs(_components.td, {
            children: ["добавить зависимость, поправить ", jsx(_components.code, {
              children: "use"
            }), ", ", jsx(_components.code, {
              children: "crate::"
            })]
          })]
        })]
      })]
    }), "\\n", jsx(_components.h2, {
      id: "паттерн-1-read-guard-переживает-запись",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#паттерн-1-read-guard-переживает-запись",
        children: "Паттерн 1: read guard переживает запись"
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
              children: " bump"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "map"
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
                color: "#D18DE6"
              },
              children: "mut"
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
              children: "u32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: ">, "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "key"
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
              children: ") {"
            })]
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // E0502 if written as: let current = map.get(key); map.insert(...);"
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
              children: " map"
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
              children: "("
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "key"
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
              children: "copied"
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
                color: "#EA8B93"
              },
              children: "    map"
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
                color: "#EA8B93"
              },
              children: "key"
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
              children: "current"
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
    }), "\\n", jsxs(_components.p, {
      children: [jsx(_components.code, {
        children: "get"
      }), " заимствует map; ", jsx(_components.code, {
        children: "insert"
      }), " требует изменяемое заимствование. Копирование самого ", jsx(_components.em, {
        children: "значения"
      }), "\\r\\n(", jsx(_components.code, {
        children: "copied"
      }), ") завершает заимствование до записи. Тот же ход работает и для ", jsx(_components.code, {
        children: "Vec"
      }), ": ", jsx(_components.code, {
        children: "let len = vec.len();"
      }), ",\\r\\nа не ", jsx(_components.code, {
        children: "let slice = &vec[..]; vec.push(..)"
      }), "."]
    }), "\\n", jsx(_components.h2, {
      id: "паттерн-2-две-изменяемые-половины",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#паттерн-2-две-изменяемые-половины",
        children: "Паттерн 2: две изменяемые половины"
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
              children: " swap_halves"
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
                color: "#D18DE6"
              },
              children: "mut"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: " ["
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "i32"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "]) {"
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
              children: "split_at_mut"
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
              children: "/"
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
              children: "second"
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
              children: "iter_mut"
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
              children: "zip"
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
                color: "#61AFEF"
              },
              children: "iter_mut"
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
                color: "#E5C07B"
              },
              children: "        std"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: "mem"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "::"
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "swap"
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
              children: ", "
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
        children: "split_at_mut"
      }), " доказывает проверке заимствований непересечение. ", jsx(_components.code, {
        children: "iter_mut().zip()"
      }), " по двум половинам\\r\\n— идиоматичный попарный цикл; индексация обеих половин в одном выражении всё равно не пройдёт."]
    }), "\\n", jsx(_components.h2, {
      id: "паттерн-3-возвращайте-буфер-а-не-заимствование-из-него",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#паттерн-3-возвращайте-буфер-а-не-заимствование-из-него",
        children: "Паттерн 3: возвращайте буфер, а не заимствование из него"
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
              children: " shout"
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
              children: ", "
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "buffer"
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
                color: "#D18DE6"
              },
              children: " mut"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " String"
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
              children: "'a"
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
                color: "#EA8B93"
              },
              children: "    buffer"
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
              children: "();"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    buffer"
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
                color: "#56B6C2"
              },
              children: "&"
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
              children: "to_uppercase"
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
              children: "    buffer"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "as_str"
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
              children: " shout_owned"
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
              children: "to_uppercase"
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
      children: ["Возврат ", jsx(_components.code, {
        children: "&str"
      }), ", привязанного к ", jsx(_components.code, {
        children: "buffer"
      }), ", работает, потому что буфером владеет вызывающий код.\\r\\nВозврат ", jsx(_components.code, {
        children: "&local"
      }), " (E0515) работать не может: ", jsx(_components.code, {
        children: "String"
      }), " умирает в конце функции. Выбор: буфер от\\r\\nвызывающего (ноль аллокаций) или владеющий возврат (одна аллокация, проще вызовы)."]
    }), "\\n", jsx(_components.h2, {
      id: "паттерн-4-временным-значениям-нужно-имя",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#паттерн-4-временным-значениям-нужно-имя",
        children: "Паттерн 4: временным значениям нужно имя"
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
              children: " first_word"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    // E0716 if written as: let word = text.split_whitespace().next().unwrap_or(\\"\\");"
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
              children: " words"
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
              children: "();"
            })]
          }), "\\n", jsxs(_components.span, {
            "data-line": "",
            children: [jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: "    words"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "first"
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
              children: "copied"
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
                color: "#98C379"
              },
              children: "\\"\\""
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
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Временный ", jsx(_components.code, {
        children: "Vec"
      }), " был бы уничтожен в конце инструкции ", jsx(_components.code, {
        children: "let"
      }), ", оставив ", jsx(_components.code, {
        children: "word"
      }), " висячим. Привязка к\\r\\n", jsx(_components.code, {
        children: "words"
      }), " продлевает его жизнь до конца блока. В реальном коде предпочитайте\\r\\n", jsx(_components.code, {
        children: "text.split_whitespace().next().unwrap_or(\\"\\")"
      }), " прямо в позиции возврата — временное значение не\\r\\nсоздаётся, потому что итератор заимствует ", jsx(_components.code, {
        children: "text"
      }), ", который переживает вызов."]
    }), "\\n", jsx(_components.h2, {
      id: "паттерн-5-замыкания-захватывают-больше-чем-кажется",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#паттерн-5-замыкания-захватывают-больше-чем-кажется",
        children: "Паттерн 5: замыкания захватывают больше, чем кажется"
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
              children: " filter_positive"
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
              children: "i32"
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
              children: "i32"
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
              children: " threshold"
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
              children: "copied"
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
              children: "filter"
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
                color: "#56B6C2"
              },
              children: " >"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " threshold"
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
              children: " sum_with_accumulator"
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
              children: "i32"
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
              children: " i32"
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
              children: " total"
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
              children: "for_each"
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
                color: "#EA8B93"
              },
              children: " total"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: " +="
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " value"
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
                color: "#EA8B93"
              },
              children: "    total"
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
      children: ["Первое замыкание заимствует ", jsx(_components.code, {
        children: "threshold"
      }), " неизменяемо — нормально, потому что его никто не меняет.\\r\\nВторое заимствует ", jsx(_components.code, {
        children: "total"
      }), " изменяемо и вызывается последовательно, поэтому заимствование\\r\\nзаканчивается вместе с ", jsx(_components.code, {
        children: "for_each"
      }), ". Проблемы начинаются, когда замыкание, которое изменяет состояние,\\r\\nсохраняют и вызывают позже: тогда заимствование живёт столько же, сколько замыкание, и любой другой\\r\\nдоступ к захваченной переменной конфликтует. Исправление — передавать состояние внутрь (", jsx(_components.code, {
        children: "fold"
      }), ") или\\r\\nделить его осознанно (", jsx(_components.code, {
        children: "Cell"
      }), ", ", jsx(_components.code, {
        children: "RefCell"
      }), ", ", jsx(_components.code, {
        children: "Atomic*"
      }), ")."]
    }), "\\n", jsx(_components.h2, {
      id: "паттерн-6-самоссылочных-структур-не-существует",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#паттерн-6-самоссылочных-структур-не-существует",
        children: "Паттерн 6: самоссылочных структур не существует"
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
              children: " struct"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Parser"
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
              children: "    source"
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
              children: " Parser"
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
              children: "source"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#D18DE6"
              },
              children: " impl"
            }), jsx(_components.span, {
              style: {
                color: "#E5C07B"
              },
              children: " Into"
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
              children: "source"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: ":"
            }), jsx(_components.span, {
              style: {
                color: "#EA8B93"
              },
              children: " source"
            }), jsx(_components.span, {
              style: {
                color: "#56B6C2"
              },
              children: "."
            }), jsx(_components.span, {
              style: {
                color: "#61AFEF"
              },
              children: "into"
            }), jsx(_components.span, {
              style: {
                color: "#ABB2BF"
              },
              children: "() }"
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
          }), "\\n", jsx(_components.span, {
            "data-line": "",
            children: jsx(_components.span, {
              style: {
                color: "#A3ABB8",
                fontStyle: "italic"
              },
              children: "    /// Borrow from \`self\` — never store the borrow next to its owner."
            })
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
              children: " first_line"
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
              children: "source"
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
              children: "next"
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
                color: "#98C379"
              },
              children: "\\"\\""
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
          })]
        })
      })]
    }), "\\n", jsxs(_components.p, {
      children: ["Хранение ", jsx(_components.code, {
        children: "&str"
      }), " в ", jsx(_components.code, {
        children: "self.source"
      }), " рядом с самим ", jsx(_components.code, {
        children: "source"
      }), " — классическая ловушка «cannot borrow as\\r\\nimmutable because it is also borrowed as mutable». Варианты: заимствовать по требованию (как выше),\\r\\nхранить индексы вместо срезов или использовать ", jsx(_components.code, {
        children: "ouroboros"
      }), "/", jsx(_components.code, {
        children: "self_cell"
      }), ", когда этот паттерн\\r\\nдействительно нужен."]
    }), "\\n", jsx(_components.h2, {
      id: "особенности-редакции-2024",
      children: jsx(_components.a, {
        className: "heading-anchor",
        href: "#особенности-редакции-2024",
        children: "Особенности редакции 2024"
      })
    }), "\\n", jsxs(_components.ul, {
      children: ["\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Временные значения в хвостовом выражении"
        }), " теперь уничтожаются до локальных переменных блока.\\r\\nЗаимствование, которое раньше компилировалось потому, что временное значение переживало хвостовое\\r\\nвыражение, может перестать компилироваться; привяжите временное значение к ", jsx(_components.code, {
          children: "let"
        }), " внутри блока или\\r\\nперестройте код так, чтобы заимствование закончилось раньше."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Временные значения в ", jsx(_components.code, {
            children: "if let"
          })]
        }), " уничтожаются до ветки ", jsx(_components.code, {
          children: "else"
        }), ", поэтому заимствование ", jsx(_components.code, {
          children: "RefCell"
        }), " в\\r\\nscrutinee больше не протекает в ", jsx(_components.code, {
          children: "else"
        }), " — код, который полагался на эту утечку (или паниковал из-за\\r\\nнеё), меняет поведение."]
      }), "\\n", jsxs(_components.li, {
        children: [jsxs(_components.strong, {
          children: ["Ссылки на ", jsx(_components.code, {
            children: "static mut"
          })]
        }), " — жёсткая ошибка (", jsx(_components.code, {
          children: "E0796"
        }), "); используйте ", jsx(_components.code, {
          children: "&raw mut"
        }), " / ", jsx(_components.code, {
          children: "addr_of_mut!"
        }), " и\\r\\n", jsx(_components.code, {
          children: "Mutex"
        }), "/", jsx(_components.code, {
          children: "OnceLock"
        }), " для всего разделяемого."]
      }), "\\n", jsxs(_components.li, {
        children: [jsx(_components.strong, {
          children: "Match ergonomics"
        }), " ужесточились: привязки ", jsx(_components.code, {
          children: "ref"
        }), "/", jsx(_components.code, {
          children: "ref mut"
        }), "/", jsx(_components.code, {
          children: "mut"
        }), " разрешены только когда режим\\r\\nпривязки по умолчанию — by-value. Шаблоны, смешивавшие ", jsx(_components.code, {
          children: "&"
        }), " и ", jsx(_components.code, {
          children: "ref"
        }), ", нужно переписать."]
      }), "\\n"]
    }), "\\n", jsx(Callout, {
      kind: "tip",
      title: "Самый дешёвый приём отладки",
      children: jsxs(_components.p, {
        children: ["Когда ошибка заимствования не имеет смысла, закомментируйте проблемную инструкцию и попросите\\r\\nкомпилятор вывести выведенный тип в месте более раннего заимствования (", jsx(_components.code, {
          children: "let _: () = value;"
        }), "). Текст\\r\\nошибки назовёт конкретный тип и область, в которой он живёт — обычно этого достаточно, чтобы\\r\\nувидеть, какое решение в дизайне неверно."]
      })
    }), "\\n", jsx(KeyPoints, {
      children: jsxs(_components.ul, {
        children: ["\\n", jsx(_components.li, {
          children: "Ошибки заимствования — это ошибки дизайна: владение, область видимости или алиасинг — именно в\\r\\nтаком порядке."
        }), "\\n", jsx(_components.li, {
          children: "Копируйте значения из map и векторов вместо удержания заимствований через изменение."
        }), "\\n", jsxs(_components.li, {
          children: [jsx(_components.code, {
            children: "split_at_mut"
          }), " (и ", jsx(_components.code, {
            children: "iter_mut().zip"
          }), ") легализуют две изменяемые половины."]
        }), "\\n", jsx(_components.li, {
          children: "Давайте временным значениям имена, когда заимствование должно пережить инструкцию."
        }), "\\n", jsx(_components.li, {
          children: "Замыкания захватывают по использованию; храните состояние вместо того, чтобы захватывать его\\r\\nизменяемо «на потом»."
        }), "\\n", jsxs(_components.li, {
          children: ["Редакция 2024 меняет порядок уничтожения временных значений, ", jsx(_components.code, {
            children: "static mut"
          }), " и match ergonomics —\\r\\nпрочитайте эти диагностики один раз, и они перестанут удивлять."]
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
};`)(s,{}),l=[{id:`читайте-диагностику-в-три-шага`,text:`Читайте диагностику в три шага`,depth:2},{id:`таблица`,text:`Таблица`,depth:2},{id:`паттерн-1-read-guard-переживает-запись`,text:`Паттерн 1: read guard переживает запись`,depth:2},{id:`паттерн-2-две-изменяемые-половины`,text:`Паттерн 2: две изменяемые половины`,depth:2},{id:`паттерн-3-возвращайте-буфер-а-не-заимствование-из-него`,text:`Паттерн 3: возвращайте буфер, а не заимствование из него`,depth:2},{id:`паттерн-4-временным-значениям-нужно-имя`,text:`Паттерн 4: временным значениям нужно имя`,depth:2},{id:`паттерн-5-замыкания-захватывают-больше-чем-кажется`,text:`Паттерн 5: замыкания захватывают больше, чем кажется`,depth:2},{id:`паттерн-6-самоссылочных-структур-не-существует`,text:`Паттерн 6: самоссылочных структур не существует`,depth:2},{id:`особенности-редакции-2024`,text:`Особенности редакции 2024`,depth:2}],u={},d=c.default;function f(){return t(a,{locale:`ru`,slug:`borrow-checker-playbook`,body:o,untranslated:!1})}export{f as default};