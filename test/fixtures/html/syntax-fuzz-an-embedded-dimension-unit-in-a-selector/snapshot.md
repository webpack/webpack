## tokenizes: tokens

```
open[0,8|1,6] text[8,15] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,15] name="style" name[1,6] content[8,15] startTag[0,8]
        childNodes: Text[8,15] value=": +0Q{a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,15]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<style>: +0Q{a</style>
```

## prints {"mode":"copy"}: code

```
<style >: +0Q{a
```
