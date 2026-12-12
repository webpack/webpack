## tokenizes: tokens

```
open[0,7|1,6] text[7,11] close[11,19|13,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,19] name="style" name[1,6] content[7,11] startTag[0,7] endTag[11,19]
        childNodes: Text[7,11] value=".a{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>.a{}</style>
```

## prints {"mode":"copy"}: code

```
<style>.a{}</STYLE>
```
