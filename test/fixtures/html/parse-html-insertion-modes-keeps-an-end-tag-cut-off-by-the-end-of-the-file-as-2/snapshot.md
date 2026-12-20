## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,15|10,15] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,15] name="title" name[1,6] content[7,15] startTag[0,7]
        childNodes: Text[7,15] value="a</title"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[15,15]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<title>a</title</title>
```

## prints {"mode":"copy"}: code

```
<title>a</title
```
