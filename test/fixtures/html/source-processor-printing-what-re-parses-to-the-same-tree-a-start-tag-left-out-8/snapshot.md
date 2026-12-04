## tokenizes: tokens

```
open[0,4|1,3] open[4,14|5,13] open[14,18|15,17] close[18,25|20,24] end=25
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,25] name="noscript" name[5,13] content[14,25] startTag[4,14]
        childNodes: Element[14,25] name="li" name[15,17] content[18,25] startTag[14,18]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[18,25]:expected-one-end-tag-but-got-another
```

## prints {"mode":"minify"}: code

```
<body><noscript><li></html></noscript></body>
```

## prints {"mode":"beautify"}: code

```
<body><noscript><li></html></noscript></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,25] name="noscript" name[5,13] content[14,25] startTag[4,14]
        childNodes: Text[14,25] value="<li></html>"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[25,25]:expected-named-closing-tag-but-got-eof
```
