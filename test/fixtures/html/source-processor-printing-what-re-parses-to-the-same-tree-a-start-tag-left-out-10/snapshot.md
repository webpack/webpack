## tokenizes: tokens

```
open[0,6|1,5] comment[6,10|7,9|6,7]< open[10,16|11,15] end=16
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,16] name="html" name[1,5] content[6,16] startTag[0,6]
    childNodes[0]: ProcessingInstruction[6,10] name="x"
    childNodes[1]: Element[10,16] name="head" name[11,15] content[16,16] startTag[10,16]
    childNodes[2]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<html><?x><head></head></html>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,16] name="html" name[1,5] content[6,16] startTag[0,6]
    childNodes[0]: ProcessingInstruction[6,10] name="x"
    childNodes[1]: Element[10,16] name="head" name[11,15] content[16,16] startTag[10,16]
    childNodes[2]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
