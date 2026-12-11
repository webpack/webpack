## tokenizes: tokens

```
open[0,7|1,6] text[7,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="title" name[1,6] content[7,10] startTag[0,7]
        childNodes: Text[7,10] value="abc"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[10,10]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<title>abc</title>
```

## prints {"mode":"copy"}: code

```
<title>abc
```
