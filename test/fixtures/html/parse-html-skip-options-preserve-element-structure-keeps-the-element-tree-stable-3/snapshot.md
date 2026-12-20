## tokenizes: tokens

```
text[0,1] open[1,8|2,7] text[8,9] close[9,17|11,16] text[17,18] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="ab"
      childNodes[1]: Element[1,17] name="table" name[2,7] content[8,9] startTag[1,8] endTag[9,17]
      childNodes[2]: Text[17,18] value="c"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[8,9]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
ab<table></table>c
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,17] name="table" name[2,7] content[8,9] startTag[1,8] endTag[9,17]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,17] name="table" name[2,7] content[8,9] startTag[1,8] endTag[9,17]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,17] name="table" name[2,7] content[8,9] startTag[1,8] endTag[9,17]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,17] name="table" name[2,7] content[8,9] startTag[1,8] endTag[9,17]
```

## prints {"mode":"copy"}: code

```
a<table>b</table>c
```
