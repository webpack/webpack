## tokenizes: tokens

```
open[0,5|1,4] attr[12,22|24,26|23,24|26,27]" open[5,28|6,11] text[28,44] close[44,52|46,51] close[52,58|54,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,58] name="svg" svg name[1,4] content[5,52] startTag[0,5] endTag[52,58]
        childNodes: Element[5,52] name="style" svg name[6,11] content[28,44] startTag[5,28] endTag[44,52]
          attributes: Attribute[12,27] name="xlink:href" value="#a" name[12,22] value[24,26]
          childNodes: Text[28,44] value="p { color: red }"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><style xlink:href="#a">p { color: red }</style></svg>
```

## prints {"mode":"minify"}: code

```
<svg><style xlink:href=#a>p { color: red }</style></svg>
```
