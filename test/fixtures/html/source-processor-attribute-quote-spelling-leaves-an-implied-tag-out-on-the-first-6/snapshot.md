## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,16|10,15] text[16,17] end=17
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,16] name="title" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
        childNodes: Text[7,8] value="L"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[16,17] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<title>L</title>x
```

## prints {"mode":"minify","collapseWhitespace":"all","removeImpliedTags":true}: code

```
<title>L</title>x
```
