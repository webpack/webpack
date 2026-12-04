## tokenizes: tokens

```
open[0,6|1,5] error[13,13]:eof-in-processing-instruction comment[6,13|7,13|6,7]< end=13
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,13] name="body" name[1,5] content[6,13] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag error[13,13]:eof-in-processing-instruction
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
    childNodes[1]: Element[0,13] name="body" name[1,5] content[6,13] startTag[0,6]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag error[13,13]:eof-in-processing-instruction
```
