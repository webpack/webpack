## tokenizes: tokens

```
open[0,7|1,6] text[7,10] close[10,18|12,17] open[18,25|19,24] text[25,44] close[44,52|46,51] end=52
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,18] name="style" name[1,6] content[7,10] startTag[0,7] endTag[10,18]
        childNodes: Text[7,10] value="a{}"
      childNodes[1]: Element[18,52] name="style" name[19,24] content[25,44] startTag[18,25] endTag[44,52]
        childNodes: Text[25,44] value="@import url(x.css);"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>a{}</style><style>@import url(x.css);</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{}</style><style>@import url(x.css);</style>
```

## prints {"mode":"minify","mergeStyles":true,"removeEmptyElements":true,"renderEmbeddedSource":"builtin"}: code

```
<style>@import url(x.css);</style>
```
