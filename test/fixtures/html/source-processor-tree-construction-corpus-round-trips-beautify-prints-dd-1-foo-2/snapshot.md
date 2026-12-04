## tokenizes: tokens

```
open[0,4|1,3] text[4,5] close[5,10|7,9] end=10
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="dd" name[1,3] content[4,5] startTag[0,4] endTag[5,10]
        childNodes: Text[4,5] value="1"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<dd>1
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="dd" name[1,3] content[4,5] startTag[0,4] endTag[5,10]
        childNodes: Text[4,5] value="1"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```
