## tokenizes: tokens

```
open[0,6|1,5] warning[6,8]:incorrectly-opened-comment warning[8,9]:unexpected-null-character comment[6,10|8,9|6,8]<! close[10,17|12,16] end=17
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,17] name="body" name[1,5] content[6,10] startTag[0,6] endTag[10,17]
      childNodes: Comment[6,10] value="�"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,8]:incorrectly-opened-comment warning[8,9]:unexpected-null-character
```

## prints {"mode":"minify"}: code

```
<body></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,17] name="body" name[1,5] content[6,10] startTag[0,6] endTag[10,17]
      childNodes: Comment[6,10] value="�"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,8]:incorrectly-opened-comment warning[8,9]:unexpected-null-character
```
