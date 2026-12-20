## tokenizes: tokens

```
text[0,6] attr[9,10|12,13|11,12|13,14]" open[6,15|7,8] close[15,19|17,18] attr[22,23|25,26|24,25|26,27]" open[19,28|20,21] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,6] value="hello "
      childNodes[1]: Element[6,19] name="i" name[7,8] content[15,15] startTag[6,15] endTag[15,19]
        attributes: Attribute[9,14] name="x" value="1" name[9,10] value[12,13]
      childNodes[2]: Element[19,28] name="p" name[20,21] content[28,28] startTag[19,28]
        attributes: Attribute[22,27] name="a" value="1" name[22,23] value[25,26]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
hello <i x="1"></i><p a="1"></p>
```

## prints {"mode":"minify"}: code

```
hello <i x=1></i><p a=1>
```

## prints {"mode":"copy"}: code

```
hello <i x="1"></i><p a="1">
```
