## tokenizes: tokens

```
open[0,3|1,2] attr[11,15|17,32|16,17|32,33]" open[3,34|4,10] text[34,37] close[37,46|39,45] attr[53,58|60,60|59,60|60,61]" attr[62,67|69,69|68,69|69,70]" open[46,71|47,52] open[71,77|72,76] close[77,84|79,83] open[84,88|85,86|86,87]/ warning[93,94]:missing-semicolon-after-character-reference text[88,95] close[95,99|97,98] end=99
```

## parses: tree

```
Document[0,99]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,99] name="p" name[1,2] content[3,95] startTag[0,3] endTag[95,99]
        childNodes[0]: Element[3,46] name="script" name[4,10] content[34,37] startTag[3,34] endTag[37,46]
          attributes: Attribute[11,33] name="type" value="text/javascript" name[11,15] value[17,32]
          childNodes: Text[34,37] value="a()"
        childNodes[1]: Element[46,71] name="input" selfClosing name[47,52] content[71,71] startTag[46,71]
          attributes[0]: Attribute[53,61] name="value" name[53,58] value[60,60]
          attributes[1]: Attribute[62,70] name="class" name[62,67] value[69,69]
        childNodes[2]: Element[71,84] name="span" name[72,76] content[77,77] startTag[71,77] endTag[77,84]
        childNodes[3]: Element[84,95] name="b" name[85,86] content[88,95] startTag[84,88]
          childNodes: Text[88,95] value="x& y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[84,88]:non-void-html-element-start-tag-with-trailing-solidus warning[93,94]:missing-semicolon-after-character-reference warning[95,99]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<p
  ><script type="text/javascript">a()</script
  ><input value="" class="" /><span></span
  ><b />x&amp y</b></p
>
```

## prints {"mode":"minify"}: code

```
<p><script type=text/javascript>a()</script><input value class><span></span><b>x& y</b>
```

## prints {"mode":"minify","fragmentContext":"svg path","removeRedundantAttributes":"all"}: code

```
<p><script type=text/javascript>a()</script><input value class><span></span><b/>x&amp y</p>
```

## prints {"mode":"copy"}: code

```
<p><script type="text/javascript">a()</script><input value="" class=""><span></span><b/>x&amp y</p>
```
