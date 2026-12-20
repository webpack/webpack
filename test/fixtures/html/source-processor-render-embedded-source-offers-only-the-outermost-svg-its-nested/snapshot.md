## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" open[0,23|1,4] open[23,30|24,29] text[30,51] close[51,59|53,58] open[59,64|60,63] open[64,71|65,69|69,70]/ close[71,77|73,76] close[77,83|79,82] end=83
```

## parses: tree

```
Document[0,83]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="svg" svg name[1,4] content[23,77] startTag[0,23] endTag[77,83]
        attributes: Attribute[5,22] name="viewBox" value="0 0 2 2" name[5,12] value[14,21]
        childNodes[0]: Element[23,59] name="style" svg name[24,29] content[30,51] startTag[23,30] endTag[51,59]
          childNodes: Text[30,51] value="  .s { fill : red }  "
        childNodes[1]: Element[59,77] name="svg" svg name[60,63] content[64,71] startTag[59,64] endTag[71,77]
          childNodes: Element[64,71] name="rect" svg selfClosing name[65,69] content[71,71] startTag[64,71]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg viewBox="0 0 2 2"
  ><style>  .s { fill : red }  </style
  ><svg><rect /></svg></svg
>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 2 2"><style>  .s { fill : red }  </style><svg><rect/></svg></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"renderSvg"},"check":{"fixture":"offeredSvg"}}: code

```
<svg v="0 0 2 2"><style>.s{fill:red}</style><svg><rect/></svg></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"renderSvg"},"check":{"fixture":"offeredSvg"}}: check

```
{"asserted":[["<svg viewBox=\"0 0 2 2\"><style>.s{fill:red}</style><svg><rect/></svg></svg>"],"<svg v=\"0 0 2 2\"><style>.s{fill:red}</style><svg><rect/></svg></svg>"]}
```

## prints {"mode":"copy"}: code

```
<svg viewBox="0 0 2 2"><style>  .s { fill : red }  </style><svg><rect/></svg></svg>
```
