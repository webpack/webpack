## tokenizes: tokens

```
comment[0,18|4,15|0,4]<!-- text[18,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes[0]: Comment[0,18] value=" @prettier "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[20,39] value="Hello        World\n"
```

## parses: errors

```
warning[20,39]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
<!-- @prettier -->

Hello        World

```

## prints {"mode":"minify"}: code

```
Hello        World

```

## prints {"mode":"copy"}: code

```
<!-- @prettier -->

Hello        World

```
