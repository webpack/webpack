## tokenizes: tokens

```
attr[3,8|9,10] attr[11,16|18,21|17,18|21,22]" attr[23,25|26,27] attr[28,32|33,35] attr[36,41|43,48|42,43|48,49]" open[0,50|1,2] text[50,51] close[51,55|53,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,55] name="b" name[1,2] content[50,51] startTag[0,50] endTag[51,55]
        attributes[0]: Attribute[3,10] name="title" value="x" name[3,8] value[9,10]
        attributes[1]: Attribute[11,22] name="class" value="z y" name[11,16] value[18,21]
        attributes[2]: Attribute[23,27] name="id" value="q" name[23,25] value[26,27]
        attributes[3]: Attribute[28,35] name="lang" value="de" name[28,32] value[33,35]
        attributes[4]: Attribute[36,49] name="style" value="a : b" name[36,41] value[43,48]
        childNodes: Text[50,51] value="n"
```

## parses: errors

```
warning[0,50]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<b title="x" class="z y" id="q" lang="de" style="a : b">n</b>
```

## prints {"mode":"minify"}: code

```
<b title=x class="z y" id=q lang=de style="a : b">n</b>
```

## prints {"mode":"copy"}: code

```
<b title=x class="z y" id=q lang=de style="a : b">n</b>
```
