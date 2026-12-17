## tokenizes: tokens

```
open[0,3|1,2] attr[6,11|12,13] open[3,14|4,5] attr[17,22|23,25] open[14,26|15,16] attr[29,34|35,36] open[26,37|27,28] attr[40,45|46,47] open[37,48|38,39] text[48,49] close[49,53|51,52] open[53,56|54,55] text[56,57] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,53] name="p" name[1,2] content[3,49] startTag[0,3] endTag[49,53]
        childNodes: Element[3,49] name="b" name[4,5] content[14,49] startTag[3,14]
          attributes: Attribute[6,13] name="class" value="x" name[6,11] value[12,13]
          childNodes: Element[14,49] name="b" name[15,16] content[26,49] startTag[14,26]
            attributes: Attribute[17,25] name="class" value="xx" name[17,22] value[23,25]
            childNodes: Element[26,49] name="b" name[27,28] content[37,49] startTag[26,37]
              attributes: Attribute[29,36] name="class" value="x" name[29,34] value[35,36]
              childNodes: Element[37,49] name="b" name[38,39] content[48,49] startTag[37,48]
                attributes: Attribute[40,47] name="class" value="x" name[40,45] value[46,47]
                childNodes: Text[48,49] value="1"
      childNodes[1]: Element[53,57] name="p" name[54,55] content[56,57] startTag[53,56]
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="class" value="x"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="class" value="xx"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="class" value="x"
              childNodes: Element[0,0] name="b"
                attributes: Attribute[-1,-1] name="class" value="x"
                childNodes: Text[56,57] value="2"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[49,53]:unexpected-end-tag warning[57,57]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p
  ><b class="x"><b class="xx"><b class="x"><b class="x">1</b></b></b></b></p
><p><b class="x"><b class="xx"><b class="x"><b class="x">2</b></b></b></b></p>
```

## prints {"mode":"minify"}: code

```
<p><b class=x><b class=xx><b class=x><b class=x>1</b></b></b></b><p><b class=x><b class=xx><b class=x><b class=x>2</b></b></b></b>
```

## prints {"mode":"copy"}: code

```
<p><b class=x><b class=xx><b class=x><b class=x>1</p><p>2
```
