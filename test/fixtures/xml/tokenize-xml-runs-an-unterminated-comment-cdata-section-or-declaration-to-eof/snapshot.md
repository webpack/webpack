## tokenizes: tokens

```
text[0,1] comment[1,7|5,7|1,5]<!-- end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Comment[1,7] value=" c"
```

## prints {"mode":"beautify"}: code

```
<!-- c-->
```

## prints {"mode":"copy"}: code

```
a<!-- c
```
