## tokenizes: tokens

```
text[0,6] comment[6,17|10,14|6,10]<!-- text[17,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,6] value="before"
      childNodes[1]: Comment[6,17] value=" hi "
      childNodes[2]: Text[17,22] value="after"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
before<!-- hi -->after
```

## prints {"mode":"minify"}: code

```
beforeafter
```
