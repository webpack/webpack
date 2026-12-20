## tokenizes: tokens

```
open[0,7|1,6] text[7,17] close[17,25|19,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,25] name="title" name[1,6] content[7,17] startTag[0,7] endTag[17,25]
        childNodes: Text[7,17] value="text</div>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<title>text</div></title>
```
