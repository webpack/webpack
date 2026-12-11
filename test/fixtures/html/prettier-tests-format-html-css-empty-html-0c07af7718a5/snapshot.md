## tokenizes: tokens

```
open[0,7|1,6] close[7,15|9,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,15] name="style" name[1,6] content[7,7] startTag[0,7] endTag[7,15]
      childNodes[1]: Text[15,16] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style></style>

```

## prints {"mode":"minify"}: code

```
<style></style>
```
