## tokenizes: tokens

```
attr[3,8|10,13|9,10|13,14]" attr[15,21|23,26|22,23|26,27]" attr[28,34|36,39|35,36|39,40]" attr[41,47|49,57|48,49|57,58]" attr[59,64|66,75|65,66|75,76]" open[0,77|1,2] text[77,78] close[78,82|80,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,82] name="p" name[1,2] content[77,78] startTag[0,77] endTag[78,82]
        attributes[0]: Attribute[3,14] name="title" value="a=b" name[3,8] value[10,13]
        attributes[1]: Attribute[15,27] name="data-x" value="a>b" name[15,21] value[23,26]
        attributes[2]: Attribute[28,40] name="data-y" value="a`b" name[28,34] value[36,39]
        attributes[3]: Attribute[41,58] name="data-z" value="a\"b" name[41,47] value[49,57]
        attributes[4]: Attribute[59,76] name="class" value="  a   b  " name[59,64] value[66,75]
        childNodes: Text[77,78] value="t"
```

## parses: errors

```
warning[0,77]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title="a=b" data-x="a>b" data-y="a`b" data-z='a"b' class="a b">t</p>
```

## prints {"mode":"minify"}: code

```
<p title="a=b" data-x="a>b" data-y="a`b" data-z='a"b' class="a b">t
```

## prints {"mode":"copy"}: code

```
<p title="a=b" data-x="a>b" data-y="a`b" data-z="a&quot;b" class="  a   b  ">t</p>
```
