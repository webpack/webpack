## tokenizes: tokens

```
open[0,10|1,9] warning[13,14]:invalid-first-character-of-tag-name text[10,14] close[14,25|16,24] end=25
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="noscript" name[1,9] content[10,10] startTag[0,10]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[10,14] value="& <>"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[13,14]:invalid-first-character-of-tag-name warning[10,14]:char-in-head-noscript warning[14,25]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<noscript>& <></noscript>
```

## prints {"mode":"beautify"}: code

```
<noscript>& <></noscript>
```
