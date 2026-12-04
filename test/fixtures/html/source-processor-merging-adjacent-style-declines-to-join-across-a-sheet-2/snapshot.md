## tokenizes: tokens

```
open[0,7|1,6] text[7,27] close[27,35|29,34] open[35,42|36,41] text[42,56] close[56,64|58,63] end=64
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,35] name="style" name[1,6] content[7,27] startTag[0,7] endTag[27,35]
        childNodes: Text[7,27] value="@namespace s url(x);"
      childNodes[1]: Element[35,64] name="style" name[36,41] content[42,56] startTag[35,42] endTag[56,64]
        childNodes: Text[42,56] value="s|a{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>@namespace s url(x);</style><style>s|a{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>@namespace s url(x);</style><style>s|a{color:red}</style>
```
