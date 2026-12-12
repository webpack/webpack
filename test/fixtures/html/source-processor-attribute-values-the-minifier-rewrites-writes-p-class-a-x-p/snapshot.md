## tokenizes: tokens

```
attr[3,8|10,13|9,10|13,14]' open[0,15|1,2] text[15,16] attr[19,24|26,31|25,26|31,32]" open[16,33|17,18] text[33,34] attr[37,42|44,49|43,44|49,50]' open[34,51|35,36] text[51,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[15,16] startTag[0,15]
        attributes: Attribute[3,14] name="class" value=" a " name[3,8] value[10,13]
        childNodes: Text[15,16] value="x"
      childNodes[1]: Element[16,34] name="p" name[17,18] content[33,34] startTag[16,33]
        attributes: Attribute[19,32] name="class" value=" a'b " name[19,24] value[26,31]
        childNodes: Text[33,34] value="y"
      childNodes[2]: Element[34,52] name="p" name[35,36] content[51,52] startTag[34,51]
        attributes: Attribute[37,50] name="class" value=" a\"b " name[37,42] value[44,49]
        childNodes: Text[51,52] value="z"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class=' a '>x</p><p class=" a'b ">y</p><p class=' a"b '>z</p>
```

## prints {"mode":"minify"}: code

```
<p class=a>x<p class="a'b">y<p class='a"b'>z
```

## prints {"mode":"copy"}: code

```
<p class=' a '>x<p class=" a'b ">y<p class=' a"b '>z
```
