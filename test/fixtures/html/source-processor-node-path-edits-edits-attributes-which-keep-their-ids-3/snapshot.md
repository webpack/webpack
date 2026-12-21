## tokenizes: tokens

```
open[0,5|1,4] attr[11,12|13,14] attr[15,22|24,31|23,24|31,32]" open[5,34|6,10|32,33]/ close[34,40|36,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[5,34] name="path" svg selfClosing name[6,10] content[34,34] startTag[5,34]
          attributes[0]: Attribute[11,14] name="d" value="m" name[11,12] value[13,14]
          attributes[1]: Attribute[15,32] name="viewBox" value="0 0 1 1" name[15,22] value[24,31]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><path d="m" viewbox="0 0 1 1" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><path d=m viewbox="0 0 1 1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg><path d=m viewbox="0 0 1 1"/></svg>
```
