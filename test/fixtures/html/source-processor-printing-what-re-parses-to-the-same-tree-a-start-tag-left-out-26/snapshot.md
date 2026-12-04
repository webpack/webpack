## tokenizes: tokens

```
close[0,7|2,6] comment[7,11|8,10|7,8]< end=11
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: ProcessingInstruction[7,11] name="x"
    childNodes[2]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```

## prints {"mode":"minify"}: code

```
</head><?x>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: ProcessingInstruction[7,11] name="x"
    childNodes[2]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```
