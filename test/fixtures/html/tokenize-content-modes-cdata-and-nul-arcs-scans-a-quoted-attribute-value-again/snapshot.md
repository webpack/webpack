## tokenizes: tokens

```
warning[6,7]:unexpected-null-character attr[3,4|6,13|5,6|13,14]" warning[18,19]:unexpected-null-character attr[15,16|18,25|17,18|25,26]' open[0,27|1,2] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="a" name[1,2] content[27,27] startTag[0,27]
        attributes[0]: Attribute[3,14] name="b" value="\u0000&y" name[3,4] value[6,13]
        attributes[1]: Attribute[15,26] name="c" value="\u0000&y" name[15,16] value[18,25]
```

## parses: errors

```
warning[6,7]:unexpected-null-character warning[18,19]:unexpected-null-character warning[0,27]:expected-doctype-but-got-start-tag warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<a b=\"\u0000&amp;y\" c='\u0000&amp;y'></a>"
```

## prints {"mode":"minify"}: code

```
"<a b=\u0000&y c=\u0000&y></a>"
```

## prints {"mode":"copy"}: code

```
"<a b=\"\u0000&amp;y\" c='\u0000&amp;y'>"
```
