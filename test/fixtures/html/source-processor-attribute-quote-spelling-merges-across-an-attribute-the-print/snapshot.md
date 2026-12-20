## tokenizes: tokens

```
open[0,7|1,6] text[7,20] close[20,28|22,27] attr[35,39|41,49|40,41|49,50]" open[28,51|29,34] text[51,65] close[65,73|67,72] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="style" name[1,6] content[7,20] startTag[0,7] endTag[20,28]
        childNodes: Text[7,20] value=".a{color:red}"
      childNodes[1]: Element[28,73] name="style" name[29,34] content[51,65] startTag[28,51] endTag[65,73]
        attributes: Attribute[35,50] name="type" value="text/css" name[35,39] value[41,49]
        childNodes: Text[51,65] value=".b{color:blue}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>.a{color:red}</style><style type="text/css">.b{color:blue}</style>
```

## prints {"mode":"minify"}: code

```
<style>.a{color:red}</style><style type=text/css>.b{color:blue}</style>
```

## prints {"mode":"minify","removeRedundantAttributes":"all","mergeStyles":true}: code

```
<style>.a{color:red}.b{color:blue}</style>
```
