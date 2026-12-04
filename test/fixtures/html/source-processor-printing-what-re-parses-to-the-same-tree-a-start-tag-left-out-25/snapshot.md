## tokenizes: tokens

```
text[0,1] close[1,8|3,7] comment[8,12|9,11|8,9]< end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,1] value="x"
    childNodes[2]: ProcessingInstruction[8,12] name="x"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
x</body><?x>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,1] value="x"
    childNodes[2]: ProcessingInstruction[8,12] name="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,1]:expected-doctype-but-got-chars
```
