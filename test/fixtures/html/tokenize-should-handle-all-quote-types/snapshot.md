## tokenizes: tokens

```
attr[5,6|8,9|7,8|9,10]" attr[11,12|14,15|13,14|15,16]' attr[17,18|19,20] open[0,21|1,4] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[21,21] startTag[0,21]
        attributes[0]: Attribute[5,10] name="a" value="1" name[5,6] value[8,9]
        attributes[1]: Attribute[11,16] name="b" value="2" name[11,12] value[14,15]
        attributes[2]: Attribute[17,20] name="c" value="3" name[17,18] value[19,20]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a="1" b="2" c="3"></div>
```

## prints {"mode":"minify"}: code

```
<div a=1 b=2 c=3></div>
```

## prints {"mode":"copy"}: code

```
<div a="1" b='2' c=3>
```
