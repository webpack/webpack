## tokenizes: tokens

```
open[0,4|1,3] open[4,10|5,9] open[10,14|11,13] open[14,20|15,19] end=20
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="h2" name[1,3] content[4,20] startTag[0,4]
        childNodes[0]: Element[4,10] name="nobr" name[5,9] content[10,10] startTag[4,10]
        childNodes[1]: Element[10,20] name="h2" name[11,13] content[14,20] startTag[10,14]
          childNodes[0]: Element[0,20] name="nobr"
          childNodes[1]: Element[14,20] name="nobr" name[15,19] content[20,20] startTag[14,20]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[14,20]:unexpected-start-tag-implies-end-tag warning[14,20]:adoption-agency-1.3 warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<h2><nobr><h2><nobr>
```

## prints {"mode":"beautify"}: code

```
<h2><nobr><h2><nobr>
```
