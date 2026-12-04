## tokenizes: tokens

```
open[0,6|1,5] comment[6,12|7,11|6,7]< open[12,15|13,14] end=15
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,15] name="body" name[1,5] content[6,15] startTag[0,6]
      childNodes[0]: ProcessingInstruction[6,12] name="pi"
      childNodes[1]: Element[12,15] name="p" name[13,14] content[15,15] startTag[12,15]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><?pi?><p></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,15] name="body" name[1,5] content[6,15] startTag[0,6]
      childNodes[0]: ProcessingInstruction[6,12] name="pi"
      childNodes[1]: Element[12,15] name="p" name[13,14] content[15,15] startTag[12,15]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
