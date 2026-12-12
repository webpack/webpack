## tokenizes: tokens

```
warning[9,10]:unexpected-null-character attr[5,6|8,11|7,8|11,12]" warning[17,18]:unexpected-null-character attr[13,14|16,19|15,16|19,20]' open[0,21|1,4] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[21,21] startTag[0,21]
        attributes[0]: Attribute[5,12] name="a" value="x\u0000y" name[5,6] value[8,11]
        attributes[1]: Attribute[13,20] name="b" value="x\u0000y" name[13,14] value[16,19]
```

## parses: errors

```
warning[9,10]:unexpected-null-character warning[17,18]:unexpected-null-character warning[0,21]:expected-doctype-but-got-start-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<div a=\"x\u0000y\" b='x\u0000y'></div>"
```

## prints {"mode":"minify"}: code

```
"<div a=x\u0000y b=x\u0000y></div>"
```

## prints {"mode":"copy"}: code

```
"<div a=\"x\u0000y\" b='x\u0000y'>"
```
