## tokenizes: tokens

```
text[0,4] open[4,11|5,10] text[11,20] close[20,28|22,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="TextMisplaced"
      childNodes[1]: Element[4,28] name="table" name[5,10] content[11,20] startTag[4,11] endTag[20,28]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[11,12]:unexpected-character-implies-table-voodoo warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,16]:unexpected-character-implies-table-voodoo warning[16,17]:unexpected-character-implies-table-voodoo warning[17,18]:unexpected-character-implies-table-voodoo warning[18,19]:unexpected-character-implies-table-voodoo warning[19,20]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
TextMisplaced<table></table>
```

## prints {"mode":"copy"}: code

```
Text<table>Misplaced</table>
```
