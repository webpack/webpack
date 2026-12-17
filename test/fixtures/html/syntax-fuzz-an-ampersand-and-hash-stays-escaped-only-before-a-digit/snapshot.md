## tokenizes: tokens

```
attr[3,4|6,13|5,6|13,14]" attr[15,16|18,26|17,18|26,27]" attr[28,29|31,38|30,31|38,39]" attr[40,41|43,50|42,43|50,51]" attr[52,53|55,63|54,55|63,64]" attr[65,66|68,75|67,68|75,76]" open[0,77|1,2] text[77,109] end=109
```

## parses: tree

```
Document[0,109]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,109] name="a" name[1,2] content[77,109] startTag[0,77]
        attributes[0]: Attribute[3,14] name="a" value="&#1" name[3,4] value[6,13]
        attributes[1]: Attribute[15,27] name="b" value="&#xa" name[15,16] value[18,26]
        attributes[2]: Attribute[28,39] name="c" value="&#x" name[28,29] value[31,38]
        attributes[3]: Attribute[40,51] name="d" value="&#a" name[40,41] value[43,50]
        attributes[4]: Attribute[52,64] name="e" value="&#x;" name[52,53] value[55,63]
        attributes[5]: Attribute[65,76] name="f" value="&#;" name[65,66] value[68,75]
        childNodes: Text[77,109] value="&# &#1 &#X; &#xg"
```

## parses: errors

```
warning[0,77]:expected-doctype-but-got-start-tag warning[109,109]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a a="&amp;#1" b="&amp;#xa" c="&amp;#x" d="&amp;#a" e="&amp;#x;" f="&amp;#;"
  >&amp;# &amp;#1 &amp;#X; &amp;#xg</a
>
```

## prints {"mode":"minify"}: code

```
<a a=&amp;#1 b=&amp;#xa c=&#x d=&#a e=&amp;#x; f=&#;>&# &amp;#1 &amp;#X; &#xg</a>
```

## prints {"mode":"copy"}: code

```
<a a="&amp;#1" b="&amp;#xa" c="&amp;#x" d="&amp;#a" e="&amp;#x;" f="&amp;#;">&amp;# &amp;#1 &amp;#X; &amp;#xg
```
