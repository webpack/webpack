## tokenizes: tokens

```
open[0,7|1,6] text[7,25] close[25,33|27,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,33] name="title" name[1,6] content[7,25] startTag[0,7] endTag[25,33]
        childNodes: Text[7,25] value="Hello <b>World</b>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<title>Hello <b>World</b></title>
```
