## tokenizes: tokens

```
text[0,1] comment[1,9|5,6|1,5]<!-- text[9,10] end=10
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,9] value="c"
      childNodes[2]: Text[9,10] value="b"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
ab
```

## parses {"options":{"skip":{"comments":true}}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="ab"
```

## parses {"options":{"skip":{"comments":true}}}: errors

```
warning[0,1]:expected-doctype-but-got-chars
```
