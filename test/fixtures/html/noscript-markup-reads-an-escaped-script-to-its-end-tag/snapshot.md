## tokenizes: tokens

```
attr[3,5|7,8|6,7|8,9]" open[0,10|1,2] text[10,11] close[11,15|13,14] open[15,25|16,24] open[25,33|26,32] text[33,60] close[60,69|62,68] attr[72,74|76,77|75,76|77,78]" open[69,79|70,71] text[79,80] close[80,84|82,83] end=84
```

## parses: tree

```
Document[0,84]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[10,11] startTag[0,10] endTag[11,15]
        attributes: Attribute[3,9] name="id" value="a" name[3,5] value[7,8]
        childNodes: Text[10,11] value="x"
      childNodes[1]: Element[15,84] name="noscript" name[16,24] content[25,84] startTag[15,25]
        childNodes[0]: Element[25,69] name="script" name[26,32] content[33,60] startTag[25,33] endTag[60,69]
          childNodes: Text[33,60] value="<!--</noscript><a href=\"x\">"
        childNodes[1]: Element[69,84] name="b" name[70,71] content[79,80] startTag[69,79] endTag[80,84]
          attributes: Attribute[72,78] name="id" value="y" name[72,74] value[76,77]
          childNodes: Text[79,80] value="z"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[84,84]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p id="a">x</p><noscript><script><!--</noscript><a href="x"></script><b id="y">z</b>
```

## prints {"mode":"minify"}: code

```
<p id=a>x</p><noscript><script><!--</noscript><a href="x"></script><b id=y>z</b>
```
