## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,41|32,40] text[41,42] close[42,53|44,52] open[53,56|54,55] text[56,57] end=57
```

## parses: tree

```
Document[0,57]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
      childNodes[1]: Element[31,41] name="noscript" name[32,40] content[41,41] startTag[31,41]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[41,42] value="a"
      childNodes[1]: Element[53,57] name="p" name[54,55] content[56,57] startTag[53,56]
        childNodes: Text[56,57] value="x"
```

## parses: errors

```
warning[41,42]:char-in-head-noscript warning[42,53]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><noscript>a</noscript><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><noscript>a</noscript><p>x
```

## prints {"mode":"minify","collapseWhitespace":"all","removeImpliedTags":"all"}: code

```
<!doctype html><title>t</title><noscript>a</noscript><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><noscript>a</noscript><p>x
```
