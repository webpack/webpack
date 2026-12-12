## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,13|10,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,13] name="title" name[1,6] content[7,13] startTag[0,7]
        childNodes: Text[7,13] value="x</tit"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[13,13]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<title>x</tit</title>
```

## prints {"mode":"copy"}: code

```
<title>x</tit
```
