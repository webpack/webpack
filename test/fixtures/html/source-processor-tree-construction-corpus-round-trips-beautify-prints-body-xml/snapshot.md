## tokenizes: tokens

```
open[0,6|1,5] warning[8,11]:disallowed-processing-instruction-target comment[6,12|7,11|6,7]< end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,12] name="body" name[1,5] content[6,12] startTag[0,6]
      childNodes: Comment[6,12] value="?xml"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[8,11]:disallowed-processing-instruction-target
```

## prints {"mode":"minify"}: code

```
<body><?xml></body>
```

## prints {"mode":"beautify"}: code

```
<body><?xml></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,12] name="body" name[1,5] content[6,12] startTag[0,6]
      childNodes: Comment[6,12] value="?xml"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[8,11]:disallowed-processing-instruction-target
```
