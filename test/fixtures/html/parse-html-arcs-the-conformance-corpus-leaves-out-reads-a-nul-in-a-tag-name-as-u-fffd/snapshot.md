## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] warning[23,24]:unexpected-null-character open[21,25|22,24] open[25,30|26,29] close[30,35|32,34] open[35,42|36,41] text[42,43] close[43,51|45,50] close[51,57|53,56] warning[60,61]:unexpected-null-character close[57,62|59,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,62] name="body" name[16,20] content[21,62] startTag[15,21]
      childNodes[0]: Element[21,35] name="x�" name[22,24] content[25,30] startTag[21,25] endTag[30,35]
        childNodes: Element[25,35] name="svg" svg name[26,29] content[30,35] startTag[25,30]
      childNodes[1]: Element[35,51] name="title" name[36,41] content[42,43] startTag[35,42] endTag[43,51]
        childNodes: Text[42,43] value="x"
```

## parses: errors

```
warning[23,24]:unexpected-null-character warning[30,35]:unexpected-end-tag warning[30,35]:unexpected-end-tag warning[51,57]:unexpected-end-tag warning[60,61]:unexpected-null-character warning[57,62]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
"<!doctype html><body><x\u0000><svg></svg></x\u0000><title>x</title></body>"
```

## prints {"mode":"copy"}: code

```
"<!doctype html><body><x\u0000><svg></x�><title>x</title></svg></x\u0000>"
```
