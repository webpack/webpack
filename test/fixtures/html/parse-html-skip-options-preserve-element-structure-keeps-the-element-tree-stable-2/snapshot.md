## tokenizes: tokens

```
open[0,7|1,6] text[7,10] open[10,14|11,13] text[14,17] close[17,22|19,21] close[22,30|24,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,10] value="foo"
      childNodes[1]: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
              childNodes: Text[14,17] value="bar"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[8,9]:unexpected-character-implies-table-voodoo warning[9,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## prints {"mode":"beautify"}: code

```
foo<table><td>bar</td></table>
```

## prints {"mode":"minify"}: code

```
foo<table><td>bar</table>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true}}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## prints {"mode":"copy"}: code

```
<table>foo<td>bar</td></table>
```
