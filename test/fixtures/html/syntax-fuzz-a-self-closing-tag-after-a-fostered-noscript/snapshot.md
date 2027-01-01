## tokenizes: tokens

```
open[0,8|1,6] open[8,18|9,17] warning[23,24]:unexpected-character-in-attribute-name attr[23,24|-1,-1] warning[25,26]:unexpected-solidus-in-tag attr[25,33|-1,-1] open[18,34|19,22] open[34,38|35,36|36,37]/ warning[39,39]:eof-before-tag-name text[38,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[8,39] name="noscript" name[9,17] content[18,39] startTag[8,18]
        childNodes: Element[18,39] name="svg" svg name[19,22] content[34,39] startTag[18,34]
          attributes[0]: Attribute[23,24] name="<" name[23,24]
          attributes[1]: Attribute[25,33] name="noscript" name[25,33]
          childNodes[0]: Element[34,38] name="a" svg selfClosing name[35,36] content[38,38] startTag[34,38]
          childNodes[1]: Text[38,39] value="<"
      childNodes[1]: Element[0,39] name="table" name[1,6] content[8,39] startTag[0,8]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,18]:unexpected-start-tag-implies-table-voodoo warning[23,24]:unexpected-character-in-attribute-name warning[25,26]:unexpected-solidus-in-tag warning[18,34]:unexpected-start-tag-implies-table-voodoo warning[39,39]:eof-before-tag-name warning[39,39]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table ><noscript><svg
</noscript><a/><
```

## prints {"mode":"minify"}: code

```
<table><noscript><svg
</noscript><a/><
```
