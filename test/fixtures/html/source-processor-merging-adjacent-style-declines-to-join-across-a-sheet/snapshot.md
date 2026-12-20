## tokenizes: tokens

```
open[0,7|1,6] text[7,50] close[50,58|52,57] open[58,65|59,64] text[65,77] close[77,85|79,84] end=85
```

## parses: tree

```
Document[0,85]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,58] name="style" name[1,6] content[7,50] startTag[0,7] endTag[50,58]
        childNodes: Text[7,50] value="@namespace url(http://www.w3.org/2000/svg);"
      childNodes[1]: Element[58,85] name="style" name[59,64] content[65,77] startTag[58,65] endTag[77,85]
        childNodes: Text[65,77] value="p{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >@namespace url(http://www.w3.org/2000/svg);</style
><style>p{color:red}</style>
```

## prints {"mode":"minify"}: code

```
<style>@namespace url(http://www.w3.org/2000/svg);</style><style>p{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>@namespace url(http://www.w3.org/2000/svg);</style><style>p{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<style>@namespace url(http://www.w3.org/2000/svg);</style><style>p{color:red}</style>
```
