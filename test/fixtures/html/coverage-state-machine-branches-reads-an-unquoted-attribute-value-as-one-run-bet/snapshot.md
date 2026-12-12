## tokenizes: tokens

```
warning[6,7]:unexpected-character-in-unquoted-attribute-value warning[8,9]:unexpected-character-in-unquoted-attribute-value warning[10,11]:unexpected-character-in-unquoted-attribute-value warning[12,13]:unexpected-character-in-unquoted-attribute-value warning[14,15]:unexpected-character-in-unquoted-attribute-value warning[16,17]:unexpected-null-character attr[3,4|5,24] attr[25,26|27,28] attr[29,30|31,32] attr[33,34|35,36] attr[37,38|39,40] attr[41,42|43,45] warning[48,49]:unexpected-character-in-unquoted-attribute-value attr[46,47|48,49] open[0,50|1,2] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="a" name[1,2] content[50,50] startTag[0,50]
        attributes[0]: Attribute[3,24] name="b" value="x\"y'z<w=v`u\u0000t&é" name[3,4] value[5,24]
        attributes[1]: Attribute[25,28] name="c" value="1" name[25,26] value[27,28]
        attributes[2]: Attribute[29,32] name="d" value="2" name[29,30] value[31,32]
        attributes[3]: Attribute[33,36] name="e" value="3" name[33,34] value[35,36]
        attributes[4]: Attribute[37,40] name="f" value="4" name[37,38] value[39,40]
        attributes[5]: Attribute[41,45] name="g" value="&h" name[41,42] value[43,45]
        attributes[6]: Attribute[46,49] name="i" value="`" name[46,47] value[48,49]
```

## parses: errors

```
warning[6,7]:unexpected-character-in-unquoted-attribute-value warning[8,9]:unexpected-character-in-unquoted-attribute-value warning[10,11]:unexpected-character-in-unquoted-attribute-value warning[12,13]:unexpected-character-in-unquoted-attribute-value warning[14,15]:unexpected-character-in-unquoted-attribute-value warning[16,17]:unexpected-null-character warning[48,49]:unexpected-character-in-unquoted-attribute-value warning[0,50]:expected-doctype-but-got-start-tag warning[50,50]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<a b=x\"y'z<w=v`u\u0000t&amp;é c=1\td=2\ne=3\ff=4\rg=&h i=`></a>"
```

## prints {"mode":"minify"}: code

```
"<a b=x\"y'z<w=v`u\u0000t&amp;é c=1 d=2 e=3 f=4 g=&h i=`></a>"
```

## prints {"mode":"copy"}: code

```
"<a b=x\"y'z<w=v`u\u0000t&amp;é c=1\td=2\ne=3\ff=4\rg=&h i=`>"
```
