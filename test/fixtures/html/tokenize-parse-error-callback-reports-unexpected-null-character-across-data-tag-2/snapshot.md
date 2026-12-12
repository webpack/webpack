## tokenizes: tokens

```
warning[7,8]:unexpected-null-character attr[3,4|6,9|5,6|9,10]" open[0,11|1,2] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="a" name[1,2] content[11,11] startTag[0,11]
        attributes: Attribute[3,10] name="b" value="x\u0000y" name[3,4] value[6,9]
```

## parses: errors

```
warning[7,8]:unexpected-null-character warning[0,11]:expected-doctype-but-got-start-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<a b=\"x\u0000y\"></a>"
```

## prints {"mode":"minify"}: code

```
"<a b=x\u0000y></a>"
```

## prints {"mode":"copy"}: code

```
"<a b=\"x\u0000y\">"
```
