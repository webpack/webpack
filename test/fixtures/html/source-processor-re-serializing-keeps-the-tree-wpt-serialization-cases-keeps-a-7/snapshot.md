## tokenizes: tokens

```
open[0,6|1,5] attr[9,10|12,18|11,12|18,19]' open[6,20|7,8] close[20,24|22,23] close[24,31|26,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="span" name[1,5] content[6,24] startTag[0,6] endTag[24,31]
        childNodes: Element[6,24] name="a" name[7,8] content[20,20] startTag[6,20] endTag[20,24]
          attributes: Attribute[9,19] name="b" value=" " name[9,10] value[12,18]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span><a b="&nbsp;"></a></span>
```

## prints {"mode":"minify"}: code

```
<span><a b= ></a></span>
```

## prints {"mode":"copy"}: code

```
<span><a b='&nbsp;'></a></span>
```
