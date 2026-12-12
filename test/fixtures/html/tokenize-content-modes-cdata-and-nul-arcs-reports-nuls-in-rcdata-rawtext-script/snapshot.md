## tokenizes: tokens

```
open[0,7|1,6] warning[14,15]:unexpected-null-character text[7,16] close[16,24|18,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,24] name="title" name[1,6] content[7,16] startTag[0,7] endTag[16,24]
        childNodes: Text[7,16] value="a&b�c"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[14,15]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<title>a&amp;b�c</title>
```

## prints {"mode":"minify"}: code

```
<title>a&b�c</title>
```

## prints {"mode":"copy"}: code

```
"<title>a&amp;b\u0000c</title>"
```
