## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] text[12,13] open[13,18|14,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[12,13] value="y"
      childNodes[1]: Element[0,18] name="table" name[1,6] content[7,18] startTag[0,7]
        childNodes[0]: Element[7,12] name="colgroup" name[8,11] content[12,12]
          childNodes: Element[7,12] name="col" selfClosing name[8,11] content[12,12] startTag[7,12]
        childNodes[1]: Element[13,18] name="colgroup" name[14,17] content[18,18]
          childNodes: Element[13,18] name="col" selfClosing name[14,17] content[18,18] startTag[13,18]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-character-implies-table-voodoo warning[18,18]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
y<table><col /><colgroup><col /></colgroup></table>
```

## prints {"mode":"minify"}: code

```
y<table><col><colgroup><col></table>
```

## prints {"mode":"copy"}: code

```
<table><col>y<col>
```
