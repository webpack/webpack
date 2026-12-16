## tokenizes: tokens

```
attr[3,7|8,9] open[0,10|1,2] text[10,11] attr[14,18|19,20] open[11,21|12,13] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="a" name[1,2] content[10,21] startTag[0,10]
        attributes: Attribute[3,9] name="href" value="1" name[3,7] value[8,9]
        childNodes: Text[10,11] value="1"
      childNodes[1]: Element[11,22] name="a" name[12,13] content[21,22] startTag[11,21]
        attributes: Attribute[14,20] name="href" value="2" name[14,18] value[19,20]
        childNodes: Text[21,22] value="2"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[11,21]:unexpected-start-tag-implies-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="1">1</a><a href="2">2</a>
```

## prints {"mode":"copy"}: code

```
<a href=1>1<a href=2>2
```

## prints {"mode":"minify"}: code

```
<a href=1>1</a><a href=2>2</a>
```
