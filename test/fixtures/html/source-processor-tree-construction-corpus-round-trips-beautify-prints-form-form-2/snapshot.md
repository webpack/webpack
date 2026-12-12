## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] close[12,19|14,18] close[19,26|21,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,12]:unexpected-start-tag warning[19,26]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<form></form>
```

## parses {"options":{"fragmentContext":"template","scripting":true}}: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,26] name="form" name[1,5] content[6,19] startTag[0,6] endTag[19,26]
      childNodes: Element[6,19] name="form" name[7,11] content[12,12] startTag[6,12] endTag[12,19]
```

## prints {"mode":"copy"}: code

```
<form><form></form></form>
```
