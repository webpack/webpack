## tokenizes: tokens

```
text[0,1] comment[1,7|2,6|1,2]< text[7,8] end=8
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: ProcessingInstruction[1,7] name="pi"
      childNodes[2]: Text[7,8] value="b"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a<?pi?>b
```
