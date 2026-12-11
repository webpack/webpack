## tokenizes: tokens

```
open[0,7|1,6] warning[8,9]:unexpected-null-character text[7,10] close[10,18|12,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,18] name="style" name[1,6] content[7,10] startTag[0,7] endTag[10,18]
        childNodes: Text[7,10] value="a�b"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[8,9]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<style>a�b</style>
```

## prints {"mode":"copy"}: code

```
"<style>a\u0000b</style>"
```
