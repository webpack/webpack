## tokenizes: tokens

```
open[0,6|1,5] attr[11,21|23,24|22,23|24,25]" open[6,26|7,10] close[26,32|28,31] close[32,39|34,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="span" name[1,5] content[6,32] startTag[0,6] endTag[32,39]
        childNodes: Element[6,32] name="svg" svg name[7,10] content[26,26] startTag[6,26] endTag[26,32]
          attributes: Attribute[11,25] name="xlink:href" value="a" name[11,21] value[23,24]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span><svg xlink:href="a"></svg></span>
```

## prints {"mode":"minify"}: code

```
<span><svg xlink:href=a></svg></span>
```
