## tokenizes: tokens

```
open[0,6|1,3|4,5]/ end=6
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="br" selfClosing name[1,3] content[6,6] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br />
```

## prints {"mode":"minify"}: code

```
<br>
```
