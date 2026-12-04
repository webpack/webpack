## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] text[13,25] close[25,33|27,32] text[33,34] open[34,41|35,40] text[41,54] close[54,62|56,61] end=62
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,62] name="body" name[1,5] content[6,62] startTag[0,6]
      childNodes[0]: Element[6,33] name="style" name[7,12] content[13,25] startTag[6,13] endTag[25,33]
        childNodes: Text[13,25] value="a{color:red}"
      childNodes[1]: Text[33,34] value="x"
      childNodes[2]: Element[34,62] name="style" name[35,40] content[41,54] startTag[34,41] endTag[54,62]
        childNodes: Text[41,54] value="b{color:#00f}"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><style>a{color:red}</style>x<style>b{color:#00f}</style></body>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<body><style>a{color:red}</style>x<style>b{color:#00f}</style></body>
```
