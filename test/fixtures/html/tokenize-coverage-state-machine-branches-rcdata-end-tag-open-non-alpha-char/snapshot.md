## tokenizes: tokens

```
open[0,7|1,6] text[7,13] close[13,21|15,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,21] name="title" name[1,6] content[7,13] startTag[0,7] endTag[13,21]
        childNodes: Text[7,13] value="a</1>b"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<title>a</1>b</title>
```
