## tokenizes: tokens

```
attr[3,7|9,10|8,9|10,11]" attr[12,16|18,19|17,18|19,20]" open[0,21|1,2] text[21,24] close[24,28|26,27] text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="a" name[1,2] content[21,24] startTag[0,21] endTag[24,28]
        attributes: Attribute[3,11] name="href" value="1" name[3,7] value[9,10]
        childNodes: Text[21,24] value="123"
      childNodes[1]: Text[28,29] value="\n"
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="1" href="2">123</a>

```

## prints {"mode":"minify"}: code

```
<a href=1>123</a>

```
