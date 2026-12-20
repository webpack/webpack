## tokenizes: tokens

```
open[0,8|1,7] text[8,9] close[9,18|11,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="option" name[1,7] content[8,9] startTag[0,8] endTag[9,18]
        childNodes: Text[8,9] value="a"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<option>a</option>
```

## prints {"mode":"minify"}: code

```
<option>a
```
