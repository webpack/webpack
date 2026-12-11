## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] open[13,17|14,16] open[17,24|18,23] text[24,36] close[36,44|38,43] close[44,49|46,48] close[49,54|51,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,54] name="ul" name[1,3] content[4,49] startTag[0,4] endTag[49,54]
        childNodes: Element[4,49] name="li" name[5,7] content[8,49] startTag[4,8]
          childNodes[0]: Text[8,9] value="a"
          childNodes[1]: Element[9,49] name="ul" name[10,12] content[13,44] startTag[9,13] endTag[44,49]
            childNodes: Element[13,44] name="li" name[14,16] content[17,44] startTag[13,17]
              childNodes: Element[17,44] name="style" name[18,23] content[24,36] startTag[17,24] endTag[36,44]
                childNodes: Text[24,36] value="a{color:red}"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a<ul><li><style>a{color:red}</style></li></ul></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<ul><li><style>a{color:red}</style></ul></ul>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<ul><li>a<ul><li><style>a{color:red}</style></ul></ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>a<ul><li><style>a{color:red}</style></ul></ul>
```
