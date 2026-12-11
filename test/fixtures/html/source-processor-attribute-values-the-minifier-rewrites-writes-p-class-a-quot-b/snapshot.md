## tokenizes: tokens

```
attr[3,8|10,21|9,10|21,22]" open[0,23|1,2] text[23,24] attr[27,28|30,40|29,30|40,41]" open[24,42|25,26] text[42,43] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="p" name[1,2] content[23,24] startTag[0,23]
        attributes: Attribute[3,22] name="class" value=" a'\"b " name[3,8] value[10,21]
        childNodes: Text[23,24] value="w"
      childNodes[1]: Element[24,43] name="p" name[25,26] content[42,43] startTag[24,42]
        attributes: Attribute[27,41] name="a" value="x'y\"z" name[27,28] value[30,40]
        childNodes: Text[42,43] value="t"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class=" a'&quot;b ">w</p><p a="x'y&quot;z">t</p>
```

## prints {"mode":"minify"}: code

```
<p class='a&#39;"b'>w<p a='x&#39;y"z'>t
```

## prints {"mode":"copy"}: code

```
<p class=" a'&quot;b ">w<p a="x'y&quot;z">t
```
