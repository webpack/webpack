## tokenizes: tokens

```
open[0,5|1,4] attr[11,12|14,15|13,14|15,16]" attr[17,18|20,21|19,20|21,22]" open[5,24|6,10|22,23]/ close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="svg" svg name[1,4] content[5,24] startTag[0,5] endTag[24,30]
        childNodes: Element[5,24] name="rect" svg selfClosing name[6,10] content[24,24] startTag[5,24]
          attributes: Attribute[11,16] name="x" value="1" name[11,12] value[14,15]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><rect x="1" x="2" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><rect x=1 /></svg>
```

## prints {"mode":"copy"}: code

```
<svg><rect x="1" x="2"/></svg>
```
