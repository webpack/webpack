## tokenizes: tokens

```
open[0,3|1,2] attr[6,11|12,13] open[3,14|4,5] attr[17,22|23,24] open[14,25|15,16] attr[28,33|34,35] open[25,36|26,27] attr[39,44|45,46] open[36,47|37,38] text[47,48] close[48,52|50,51] open[52,55|53,54] text[55,56] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,52] name="p" name[1,2] content[3,48] startTag[0,3] endTag[48,52]
        childNodes: Element[3,48] name="b" name[4,5] content[14,48] startTag[3,14]
          attributes: Attribute[6,13] name="class" value="x" name[6,11] value[12,13]
          childNodes: Element[14,48] name="b" name[15,16] content[25,48] startTag[14,25]
            attributes: Attribute[17,24] name="class" value="y" name[17,22] value[23,24]
            childNodes: Element[25,48] name="b" name[26,27] content[36,48] startTag[25,36]
              attributes: Attribute[28,35] name="class" value="z" name[28,33] value[34,35]
              childNodes: Element[36,48] name="b" name[37,38] content[47,48] startTag[36,47]
                attributes: Attribute[39,46] name="class" value="w" name[39,44] value[45,46]
                childNodes: Text[47,48] value="1"
      childNodes[1]: Element[52,56] name="p" name[53,54] content[55,56] startTag[52,55]
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="class" value="x"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="class" value="y"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="class" value="z"
              childNodes: Element[0,0] name="b"
                attributes: Attribute[-1,-1] name="class" value="w"
                childNodes: Text[55,56] value="2"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[48,52]:unexpected-end-tag warning[56,56]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p
  ><b class="x"><b class="y"><b class="z"><b class="w">1</b></b></b></b></p
><p><b class="x"><b class="y"><b class="z"><b class="w">2</b></b></b></b></p>
```

## prints {"mode":"minify"}: code

```
<p><b class=x><b class=y><b class=z><b class=w>1</b></b></b></b><p><b class=x><b class=y><b class=z><b class=w>2</b></b></b></b>
```

## prints {"mode":"copy"}: code

```
<p><b class=x><b class=y><b class=z><b class=w>1</p><p>2
```
