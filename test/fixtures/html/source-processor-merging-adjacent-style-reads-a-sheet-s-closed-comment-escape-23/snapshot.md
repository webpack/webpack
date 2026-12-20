## tokenizes: tokens

```
open[0,7|1,6] text[7,22] close[22,30|24,29] open[30,37|31,36] text[37,49] close[49,57|51,56] open[57,64|58,63] text[64,67] close[67,75|69,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,30] name="style" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="@import url(x);"
      childNodes[1]: Element[30,57] name="style" name[31,36] content[37,49] startTag[30,37] endTag[49,57]
        childNodes: Text[37,49] value="<!-- a{} -->"
      childNodes[2]: Element[57,75] name="style" name[58,63] content[64,67] startTag[57,64] endTag[67,75]
        childNodes: Text[64,67] value="b{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>@import url(x);</style><style><!-- a{} --></style><style>b{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>@import url(x);<!-- a{} -->b{}</style>
```
