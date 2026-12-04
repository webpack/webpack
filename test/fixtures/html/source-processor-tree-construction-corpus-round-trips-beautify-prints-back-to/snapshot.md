## tokenizes: tokens

```
error[2,2]:eof-in-processing-instruction comment[0,2|1,2|0,1]< end=2
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[2,2]:eof-in-processing-instruction warning[2,2]:expected-doctype-but-got-eof
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
error[2,2]:eof-in-processing-instruction warning[2,2]:expected-doctype-but-got-eof
```
