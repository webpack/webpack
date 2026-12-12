## tokenizes: tokens

```
text[0,4] open[4,11|5,10] open[11,18|12,17] open[18,22|19,21] text[22,26] open[26,30|27,29] text[30,34] close[34,42|36,41] text[42,47] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="textcell"
      childNodes[1]: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
              childNodes: Text[30,34] value="real"
      childNodes[2]: Text[42,47] value="after"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
textcell<table><tbody><tr><td>real</td></tr></tbody></table>after
```

## prints {"mode":"minify"}: code

```
textcell<table><tr><td>real</table>after
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true}}}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"copy"}: code

```
text<table><tbody><tr>cell<td>real</table>after
```
