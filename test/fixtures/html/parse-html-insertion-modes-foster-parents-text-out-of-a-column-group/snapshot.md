## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] text[17,21] close[21,32|23,31] close[32,40|34,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[18,21] value="foo"
      childNodes[1]: Element[0,40] name="table" name[1,6] content[7,32] startTag[0,7] endTag[32,40]
        childNodes: Element[7,18] name="colgroup" name[8,16] content[17,18] startTag[7,17]
          childNodes: Text[17,18] value=" "
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[18,19]:unexpected-character-implies-table-voodoo warning[19,20]:unexpected-character-implies-table-voodoo warning[20,21]:unexpected-character-implies-table-voodoo warning[21,32]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
foo<table><colgroup> </colgroup></table>
```

## prints {"mode":"minify"}: code

```
foo<table><colgroup> </table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup> foo</colgroup></table>
```
