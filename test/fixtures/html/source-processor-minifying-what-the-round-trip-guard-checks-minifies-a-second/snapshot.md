## tokenizes: tokens

```
attr[6,12|14,16|13,14|16,17]" open[0,18|1,5] text[18,19] open[19,22|20,21] text[22,23] attr[29,35|37,39|36,37|39,40]" open[23,41|24,28] text[41,42] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="form" name[1,5] content[18,42] startTag[0,18]
        attributes: Attribute[6,17] name="action" value="/a" name[6,12] value[14,16]
        childNodes[0]: Text[18,19] value="\n"
        childNodes[1]: Element[19,42] name="p" name[20,21] content[22,42] startTag[19,22]
          childNodes: Text[22,42] value="xy"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag warning[23,41]:unexpected-start-tag warning[42,42]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form action="/a">
<p>xy</p></form>
```

## prints {"mode":"minify"}: code

```
<form action=/a>
<p>xy</form>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<form action=/a><p>xy</form>
```

## prints {"mode":"copy"}: code

```
<form action="/a">
<p>x<form action="/b">y
```
