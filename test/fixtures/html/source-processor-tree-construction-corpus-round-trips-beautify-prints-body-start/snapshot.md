## tokenizes: tokens

```
open[0,6|1,5] error[14,14]:eof-in-processing-instruction comment[6,14|7,14|6,7]< end=14
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,14] name="body" name[1,5] content[6,14] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag error[14,14]:eof-in-processing-instruction
```

## prints {"mode":"minify"}: code

```
<body></body>
```

## prints {"mode":"beautify"}: code

```
<body></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,14] name="body" name[1,5] content[6,14] startTag[0,6]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag error[14,14]:eof-in-processing-instruction
```
