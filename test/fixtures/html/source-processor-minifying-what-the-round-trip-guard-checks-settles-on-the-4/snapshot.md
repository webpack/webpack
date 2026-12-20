## tokenizes: tokens

```
attr[6,12|13,15] open[0,16|1,5] open[16,19|17,18] text[19,21] close[21,28|23,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="form" name[1,5] content[16,16] startTag[0,16]
        attributes: Attribute[6,15] name="action" value="/a" name[6,12] value[13,15]
        childNodes: Element[16,21] name="p" name[17,18] content[19,21] startTag[16,19]
          childNodes: Text[19,21] value="xy"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<form action="/a"><p>xy</p></form>
```

## prints {"mode":"minify"}: code

```
<form action=/a><p>xy</form>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<form action=/a><p>xy</form>
```

## prints {"mode":"copy"}: code

```
<form action=/a><p>xy</form>
```
