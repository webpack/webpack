## tokenizes: tokens

```
comment[0,14|4,11|0,4]<!-- text[14,20] end=20
```

## parses: tree

```
Document[0,20]
  childNodes[0]: Comment[0,14] value=" hello "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[16,20] value="123\n"
```

## parses: errors

```
warning[16,20]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
<!-- hello -->

123

```

## prints {"mode":"minify"}: code

```
123

```

## prints {"mode":"copy"}: code

```
<!-- hello -->

123

```
