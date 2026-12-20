## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] open[13,17|14,16] text[17,18] close[18,23|20,22] close[23,28|25,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="ul" name[1,3] content[4,23] startTag[0,4] endTag[23,28]
        childNodes: Element[4,23] name="li" name[5,7] content[8,23] startTag[4,8]
          childNodes[0]: Text[8,9] value="a"
          childNodes[1]: Element[9,23] name="ul" name[10,12] content[13,18] startTag[9,13] endTag[18,23]
            childNodes: Element[13,18] name="li" name[14,16] content[17,18] startTag[13,17]
              childNodes: Text[17,18] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a<ul><li>b</li></ul></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<ul><li>b</ul></ul>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<ul><li>a<ul><li>b</ul></ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>a<ul><li>b</ul></ul>
```
