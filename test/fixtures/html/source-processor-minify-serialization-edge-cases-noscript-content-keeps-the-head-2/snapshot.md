## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] text[31,35] close[35,46|37,45] close[46,53|48,52] text[53,54] open[54,60|55,59] text[60,61] end=61
```

## parses: tree

```
Document[0,61]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,31] name="head" name[16,20] content[21,31] startTag[15,21]
      childNodes: Element[21,31] name="noscript" name[22,30] content[31,31] startTag[21,31]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[31,61] value="PASS\nx"
```

## parses: errors

```
warning[31,35]:char-in-head-noscript warning[35,46]:unexpected-end-tag warning[46,53]:unexpected-end-tag warning[54,60]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head><noscript>PASS</noscript></head>
<body>x</body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript>PASS</noscript></head>
<body>x
```
