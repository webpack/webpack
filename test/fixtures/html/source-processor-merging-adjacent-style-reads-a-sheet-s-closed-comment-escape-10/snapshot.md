## tokenizes: tokens

```
open[0,7|1,6] text[7,21] close[21,29|23,28] open[29,36|30,35] text[36,39] close[39,47|41,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,29] name="style" name[1,6] content[7,21] startTag[0,7] endTag[21,29]
        childNodes: Text[7,21] value="@import url(x)"
      childNodes[1]: Element[29,47] name="style" name[30,35] content[36,39] startTag[29,36] endTag[39,47]
        childNodes: Text[36,39] value="c{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>@import url(x)</style><style>c{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>@import url(x);c{}</style>
```
