## tokenizes: tokens

```
open[0,3|1,2] text[3,4] attr[7,12|14,15|13,14|15,16]" open[4,17|5,6] attr[20,25|27,28|26,27|28,29]" open[17,30|18,19] attr[33,38|40,41|39,40|41,42]" open[30,43|31,32] attr[46,51|53,54|52,53|54,55]" open[43,56|44,45] text[56,57] close[57,61|59,60] open[61,64|62,63] text[64,65] end=65
```

## parses: tree

```
Document[0,65]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,61] name="p" name[1,2] content[3,57] startTag[0,3] endTag[57,61]
        childNodes[0]: Text[3,4] value="1"
        childNodes[1]: Element[4,57] name="b" name[5,6] content[17,57] startTag[4,17]
          attributes: Attribute[7,16] name="class" value="x" name[7,12] value[14,15]
          childNodes: Element[17,57] name="b" name[18,19] content[30,57] startTag[17,30]
            attributes: Attribute[20,29] name="class" value="x" name[20,25] value[27,28]
            childNodes: Element[30,57] name="b" name[31,32] content[43,57] startTag[30,43]
              attributes: Attribute[33,42] name="class" value="x" name[33,38] value[40,41]
              childNodes: Element[43,57] name="b" name[44,45] content[56,57] startTag[43,56]
                attributes: Attribute[46,55] name="class" value="x" name[46,51] value[53,54]
                childNodes: Text[56,57] value="2"
      childNodes[1]: Element[61,65] name="p" name[62,63] content[64,65] startTag[61,64]
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="class" value="x"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="class" value="x"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="class" value="x"
              childNodes: Text[64,65] value="3"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[57,61]:unexpected-end-tag warning[65,65]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p
  >1<b class="x"><b class="x"><b class="x"><b class="x">2</b></b></b></b></p
><p><b class="x"><b class="x"><b class="x">3</b></b></b></p>
```

## prints {"mode":"minify"}: code

```
<p>1<b class=x><b class=x><b class=x><b class=x>2</b></b></b></b><p><b class=x><b class=x><b class=x>3</b></b></b>
```

## prints {"mode":"copy"}: code

```
<p>1<b class="x"><b class="x"><b class="x"><b class="x">2</p><p>3
```
