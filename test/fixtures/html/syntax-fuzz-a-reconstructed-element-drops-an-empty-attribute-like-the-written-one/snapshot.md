## tokenizes: tokens

```
attr[6,11|-1,-1] open[0,13|1,5] open[13,22|14,21] open[22,28|23,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,13] name="nobr" name[1,5] content[13,13] startTag[0,13]
        attributes: Attribute[6,11] name="class" name[6,11]
      childNodes[1]: Element[13,28] name="article" name[14,21] content[22,28] startTag[13,22]
        childNodes[0]: Element[0,28] name="nobr"
          attributes: Attribute[-1,-1] name="class"
        childNodes[1]: Element[22,28] name="nobr" name[23,27] content[28,28] startTag[22,28]
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[22,28]:unexpected-start-tag-implies-end-tag warning[22,28]:adoption-agency-1.3 warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<nobr
class
></nobr><article><nobr class></nobr><nobr></nobr></article>
```

## prints {"mode":"minify"}: code

```
<nobr class></nobr><article><nobr class></nobr><nobr></nobr></article>
```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<nobr></nobr><article><nobr></nobr><nobr></nobr></article>
```
