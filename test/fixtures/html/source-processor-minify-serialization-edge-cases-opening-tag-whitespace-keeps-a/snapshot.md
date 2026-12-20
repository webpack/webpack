## tokenizes: tokens

```
open[0,5|1,4] attr[15,16|18,19|17,18|19,20]' open[5,25|6,12|23,24]/ close[25,31|27,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="svg" svg name[1,4] content[5,25] startTag[0,5] endTag[25,31]
        childNodes: Element[5,25] name="circle" svg selfClosing name[6,12] content[25,25] startTag[5,25]
          attributes: Attribute[15,20] name="r" value="1" name[15,16] value[18,19]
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
<svg><circle   r='1'   /></svg>
```
