## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" attr[9,10|12,13|11,12|13,14]" attr[15,16|18,19|17,18|19,20]" open[0,21|1,2] text[21,22] close[22,26|24,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="p" name[1,2] content[21,22] startTag[0,21] endTag[22,26]
        attributes[0]: Attribute[3,8] name="a" value="1" name[3,4] value[6,7]
        attributes[1]: Attribute[9,14] name="b" value="2" name[9,10] value[12,13]
        attributes[2]: Attribute[15,20] name="c" value="3" name[15,16] value[18,19]
        childNodes: Text[21,22] value="x"
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="1" b="2" c="3">x</p>
```

## prints {"mode":"minify"}: code

```
<p a=1 b=2 c=3>x
```
