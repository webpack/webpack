## tokenizes: tokens

```
open[0,10|1,9] text[10,29] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="textarea" name[1,9] content[10,29] startTag[0,10]
        childNodes: Text[10,29] value="<!--c-->  <bgsound>"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[29,29]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<textarea><!--c-->  <bgsound></textarea>
```

## parses {"options":{"fragmentContext":"colgroup"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Comment[10,18] value="c"
    childNodes[1]: Text[18,20] value="  "
```

## parses {"options":{"fragmentContext":"colgroup"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,10]:unexpected-start-tag warning[20,29]:unexpected-start-tag
```

## parses {"options":{"fragmentContext":"colgroup"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes[0]: Comment[10,18] value=\"c\"\nchildNodes[1]: Text[18,20] value=\"  \""]}
```
