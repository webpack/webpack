## tokenizes: tokens

```
open[0,5|1,4] close[5,15|7,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="div" name[1,4] content[5,16] startTag[0,5]
        childNodes: Text[15,16] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,15]:unexpected-end-tag warning[16,16]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div>x</div>
```

## prints {"mode":"copy"}: code

```
<div></sarcasm>x
```
