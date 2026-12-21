## tokenizes: tokens

```
attr[3,5|7,8|6,7|8,9]" open[0,10|1,2] text[10,11] close[11,15|13,14] open[15,25|16,24] error[57,57]:eof-in-comment comment[25,57|29,57|25,29]<!-- end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[10,11] startTag[0,10] endTag[11,15]
        attributes: Attribute[3,9] name="id" value="a" name[3,5] value[7,8]
        childNodes: Text[10,11] value="x"
      childNodes[1]: Element[15,57] name="noscript" name[16,24] content[25,57] startTag[15,25]
        childNodes: Comment[25,57] value="</noscript><a href=\"x\">z</a>"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag error[57,57]:eof-in-comment warning[57,57]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p id="a">x</p><noscript><!--</noscript><a href="x">z</a>
```

## prints {"mode":"minify"}: code

```
<p id=a>x</p><noscript><!--</noscript><a href="x">z</a>
```
