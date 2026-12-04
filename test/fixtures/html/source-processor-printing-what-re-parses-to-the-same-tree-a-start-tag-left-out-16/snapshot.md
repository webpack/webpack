## tokenizes: tokens

```
open[0,6|1,5] close[6,13|8,12] comment[13,17|14,16|13,14]< open[17,23|18,22] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="head" name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: ProcessingInstruction[13,17] name="x"
    childNodes[2]: Element[17,23] name="body" name[18,22] content[23,23] startTag[17,23]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<head></head><?x><body></body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
</head><?x>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="head" name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: ProcessingInstruction[13,17] name="x"
    childNodes[2]: Element[17,23] name="body" name[18,22] content[23,23] startTag[17,23]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
