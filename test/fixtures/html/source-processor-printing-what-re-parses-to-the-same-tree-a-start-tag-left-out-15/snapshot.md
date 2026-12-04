## tokenizes: tokens

```
open[0,6|1,5] text[6,7] close[7,14|9,13] comment[14,18|15,17|14,15]< end=18
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,14] name="body" name[1,5] content[6,7] startTag[0,6] endTag[7,14]
      childNodes: Text[6,7] value="x"
    childNodes[2]: ProcessingInstruction[14,18] name="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body>x</body><?x>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
x</body><?x>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,14] name="body" name[1,5] content[6,7] startTag[0,6] endTag[7,14]
      childNodes: Text[6,7] value="x"
    childNodes[2]: ProcessingInstruction[14,18] name="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
