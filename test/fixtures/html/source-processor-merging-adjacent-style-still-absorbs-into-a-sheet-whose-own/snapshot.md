## tokenizes: tokens

```
open[0,7|1,6] text[7,38] close[38,46|40,45] open[46,53|47,52] text[53,66] close[66,74|68,73] end=74
```

## parses: tree

```
Document[0,74]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,46] name="style" name[1,6] content[7,38] startTag[0,7] endTag[38,46]
        childNodes: Text[7,38] value="@import url(x.css);a{color:red}"
      childNodes[1]: Element[46,74] name="style" name[47,52] content[53,66] startTag[46,53] endTag[66,74]
        childNodes: Text[53,66] value="b{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>@import url(x.css);a{color:red}</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>@import url(x.css);a{color:red}b{color:#00f}</style>
```
