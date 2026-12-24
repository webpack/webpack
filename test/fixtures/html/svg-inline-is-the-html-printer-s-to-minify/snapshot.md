## tokenizes: tokens

```
open[0,5|1,4] text[5,6] open[6,15|7,11|13,14]/ text[15,16] close[16,22|18,21] attr[27,30|32,63|31,32|63,64]" open[22,65|23,26] text[65,66] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,22] name="svg" svg name[1,4] content[5,16] startTag[0,5] endTag[16,22]
        childNodes[0]: Text[5,6] value=" "
        childNodes[1]: Element[6,15] name="rect" svg selfClosing name[7,11] content[15,15] startTag[6,15]
        childNodes[2]: Text[15,16] value=" "
      childNodes[1]: Element[22,65] name="img" selfClosing name[23,26] content[65,65] startTag[22,65]
        attributes: Attribute[27,64] name="src" value="data:image/svg+xml,<svg> </svg>" name[27,30] value[32,63]
      childNodes[2]: Text[65,66] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg> <rect /> </svg><img src="data:image/svg+xml,<svg> </svg>" />

```

## prints {"mode":"minify"}: code

```
<svg> <rect/> </svg><img src="data:image/svg+xml,<svg> </svg>">

```

## prints {"print":"htmlMinify","svg":true}: code

```
<svg> <rect/> </svg><img src="data:image/svg+xml,<svg> </svg>">

```

## prints {"mode":"copy"}: code

```
<svg> <rect  /> </svg><img src="data:image/svg+xml,<svg> </svg>">

```
