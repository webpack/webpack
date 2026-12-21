## tokenizes: tokens

```
open[0,5|1,4] attr[15,16|17,18] open[5,23|6,12|21,22]/ close[23,29|25,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="svg" svg name[1,4] content[5,23] startTag[0,5] endTag[23,29]
        childNodes: Element[5,23] name="circle" svg selfClosing name[6,12] content[23,23] startTag[5,23]
          attributes: Attribute[15,18] name="r" value="1" name[15,16] value[17,18]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><circle r="1" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><circle r=1 /></svg>
```

## prints {"mode":"copy"}: code

```
<svg><circle   r=1   /></svg>
```
