## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] text[17,19] open[19,24|20,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[18,19] value="x"
      childNodes[1]: Element[0,24] name="table" name[1,6] content[7,24] startTag[0,7]
        childNodes[0]: Element[7,18] name="colgroup" name[8,16] content[17,18] startTag[7,17]
          childNodes: Text[17,18] value=" "
        childNodes[1]: Element[19,24] name="colgroup" name[20,23] content[24,24]
          childNodes: Element[19,24] name="col" selfClosing name[20,23] content[24,24] startTag[19,24]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[18,19]:unexpected-character-implies-table-voodoo warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
x<table><colgroup> </colgroup><colgroup><col /></colgroup></table>
```

## prints {"mode":"minify"}: code

```
x<table><colgroup> <colgroup><col></table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup> x<col>
```
