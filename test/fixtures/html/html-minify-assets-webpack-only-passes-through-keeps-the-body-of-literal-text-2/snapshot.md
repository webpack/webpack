## tokenizes: tokens

```
open[0,7|1,6] text[7,31] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,39] name="style" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Text[7,31] value=".a[x='<'] { color: red }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>.a[x='<'] { color: red }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<style>.a[x="<"]{color:red}</style>
```
