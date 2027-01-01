## tokenizes: tokens

```
open[0,10|1,9] warning[15,16]:unexpected-character-in-attribute-name attr[15,16|-1,-1] warning[17,18]:unexpected-solidus-in-tag attr[17,25|-1,-1] open[10,26|11,14] open[26,30|27,28|28,29]/ warning[31,31]:eof-before-tag-name text[30,31] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="noscript" name[1,9] content[10,10] startTag[0,10]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[10,31] name="svg" svg name[11,14] content[26,31] startTag[10,26]
        attributes[0]: Attribute[15,16] name="<" name[15,16]
        attributes[1]: Attribute[17,25] name="noscript" name[17,25]
        childNodes[0]: Element[26,30] name="a" svg selfClosing name[27,28] content[30,30] startTag[26,30]
        childNodes[1]: Text[30,31] value="<"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[15,16]:unexpected-character-in-attribute-name warning[17,18]:unexpected-solidus-in-tag warning[10,26]:unexpected-inhead-noscript-tag warning[31,31]:eof-before-tag-name warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<noscript><svg
</noscript><a/><
```
