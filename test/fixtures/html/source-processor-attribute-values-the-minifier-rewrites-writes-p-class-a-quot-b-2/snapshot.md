## tokenizes: tokens

```
attr[3,8|10,18|9,10|18,19]' open[0,20|1,2] text[20,21] attr[24,25|27,36|26,27|36,37]' open[21,38|22,23] text[38,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="p" name[1,2] content[20,21] startTag[0,20]
        attributes: Attribute[3,19] name="class" value="a'\"b" name[3,8] value[10,18]
        childNodes: Text[20,21] value="w"
      childNodes[1]: Element[21,39] name="p" name[22,23] content[38,39] startTag[21,38]
        attributes: Attribute[24,37] name="a" value="x'y\"z" name[24,25] value[27,36]
        childNodes: Text[38,39] value="t"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class='a&#39;"b'>w</p><p a='x&#39;y"z'>t</p>
```

## prints {"mode":"minify"}: code

```
<p class='a&#39;"b'>w<p a='x&#39;y"z'>t
```

## prints {"mode":"copy"}: code

```
<p class='a&#39;"b'>w<p a='x&#39;y"z'>t
```
