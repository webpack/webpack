## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] text[13,14] close[14,19|16,18] close[19,24|21,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="dl" name[1,3] content[4,19] startTag[0,4] endTag[19,24]
        childNodes[0]: Element[4,9] name="dt" name[5,7] content[8,9] startTag[4,8]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Element[9,19] name="dt" name[10,12] content[13,14] startTag[9,13] endTag[14,19]
          childNodes: Text[13,14] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<dl><dt>a</dt><dt>b</dt></dl>
```

## prints {"mode":"minify"}: code

```
<dl><dt>a<dt>b</dt></dl>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<dl><dt>a<dt>b</dt></dl>
```

## prints {"mode":"copy"}: code

```
<dl><dt>a<dt>b</dt></dl>
```
