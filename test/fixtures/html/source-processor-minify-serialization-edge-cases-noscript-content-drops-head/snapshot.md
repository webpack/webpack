## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,28|22,27] text[28,29] close[29,37|31,36] open[37,47|38,46] text[47,48] close[48,59|50,58] close[59,66|61,65] text[66,67] open[67,73|68,72] open[73,76|74,75] text[76,77] end=77
```

## parses: tree

```
Document[0,77]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,47] name="head" name[16,20] content[21,47] startTag[15,21]
      childNodes[0]: Element[21,37] name="title" name[22,27] content[28,29] startTag[21,28] endTag[29,37]
        childNodes: Text[28,29] value="t"
      childNodes[1]: Element[37,47] name="noscript" name[38,46] content[47,47] startTag[37,47]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[47,67] value="a\n"
      childNodes[1]: Element[73,77] name="p" name[74,75] content[76,77] startTag[73,76]
        childNodes: Text[76,77] value="x"
```

## parses: errors

```
warning[47,48]:char-in-head-noscript warning[48,59]:unexpected-end-tag warning[59,66]:unexpected-end-tag warning[67,73]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head><title>t</title><noscript>a</noscript></head>
<body><p>x</p></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>t</title><noscript>a</noscript></head>
<body><p>x</body>
```

## prints {"mode":"minify","collapseWhitespace":"all","removeImpliedTags":"all"}: code

```
<!doctype html><title>t</title><noscript>a</noscript><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><title>t</title><noscript>a</noscript></head>
<body><p>x
```
