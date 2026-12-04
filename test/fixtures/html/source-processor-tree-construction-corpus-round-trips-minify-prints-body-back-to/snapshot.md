## tokenizes: tokens

```
open[0,6|1,5] comment[6,10|7,9|6,7]< end=10
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,10] name="body" name[1,5] content[6,10] startTag[0,6]
      childNodes: ProcessingInstruction[6,10] name="_"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><?_></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,10] name="body" name[1,5] content[6,10] startTag[0,6]
      childNodes: ProcessingInstruction[6,10] name="_"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
