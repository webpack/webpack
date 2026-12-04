## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,29] close[29,37|31,36] close[37,43|39,42] end=43
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="svg" svg name[1,4] content[5,37] startTag[0,5] endTag[37,43]
        childNodes: Element[5,37] name="style" svg name[6,11] content[12,29] startTag[5,12] endTag[29,37]
          childNodes: Text[12,29] value="a { color : red }"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><style>a { color : red }</style></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg><style>a{color:red}</style></svg>
```

## prints {"mode":"beautify"}: code

```
<svg><style>a { color : red }</style></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="svg" svg name[1,4] content[5,37] startTag[0,5] endTag[37,43]
        childNodes: Element[5,37] name="style" svg name[6,11] content[12,29] startTag[5,12] endTag[29,37]
          childNodes: Text[12,29] value="a { color : red }"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
