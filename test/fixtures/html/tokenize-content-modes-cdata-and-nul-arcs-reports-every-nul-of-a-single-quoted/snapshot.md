## tokenizes: tokens

```
warning[6,7]:unexpected-null-character warning[8,9]:unexpected-null-character attr[3,4|6,10|5,6|10,11]' open[0,12|1,2] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="a" name[1,2] content[12,12] startTag[0,12]
        attributes: Attribute[3,11] name="x" value="\u0000b\u0000c" name[3,4] value[6,10]
```

## parses: errors

```
warning[6,7]:unexpected-null-character warning[8,9]:unexpected-null-character warning[0,12]:expected-doctype-but-got-start-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<a x='\u0000b\u0000c'></a>"
```

## prints {"mode":"minify"}: code

```
"<a x=\u0000b\u0000c></a>"
```

## prints {"mode":"copy"}: code

```
"<a x='\u0000b\u0000c'>"
```
