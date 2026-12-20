## tokenizes: tokens

```
open[0,6|1,5] attr[9,10|12,13|11,12|13,14]' open[6,15|7,8] close[15,19|17,18] close[19,26|21,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="span" name[1,5] content[6,19] startTag[0,6] endTag[19,26]
        childNodes: Element[6,19] name="a" name[7,8] content[15,15] startTag[6,15] endTag[15,19]
          attributes: Attribute[9,14] name="b" value="&" name[9,10] value[12,13]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span><a b="&"></a></span>
```

## prints {"mode":"minify"}: code

```
<span><a b=&></a></span>
```

## prints {"mode":"copy"}: code

```
<span><a b='&'></a></span>
```
