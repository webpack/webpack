## tokenizes: tokens

```
open[0,7|1,6] open[7,13|8,12] open[13,23|14,22] open[23,26|24,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[13,26] name="noscript" name[14,22] content[23,26] startTag[13,23]
        childNodes: Element[23,26] name="i" name[24,25] content[26,26] startTag[23,26]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[0,7]:unexpected-start-tag-ignored warning[7,13]:unexpected-start-tag warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body><noscript><i></noscript></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[13,26] name="noscript" name[14,22] content[23,26] startTag[13,23]
        childNodes: Text[23,26] value="<i>"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[0,7]:unexpected-start-tag-ignored warning[7,13]:unexpected-start-tag warning[26,26]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"copy"}: code

```
<tbody><body><noscript><i>
```
