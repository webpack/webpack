## tokenizes: tokens

```
open[0,6|1,5] text[6,7] open[7,13|8,12] text[13,14] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,13] name="nobr" name[1,5] content[6,13] startTag[0,6]
        childNodes: Text[6,7] value="1"
      childNodes[1]: Element[7,14] name="nobr" name[8,12] content[13,14] startTag[7,13]
        childNodes: Text[13,14] value="2"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[7,13]:unexpected-start-tag-implies-end-tag warning[14,14]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<nobr>1</nobr><nobr>2</nobr>
```

## prints {"mode":"copy"}: code

```
<nobr>1<nobr>2
```
