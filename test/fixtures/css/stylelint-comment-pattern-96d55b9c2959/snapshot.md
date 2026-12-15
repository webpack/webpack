## tokenizes: tokens

```
comment[0,34|2,32|0,2]/* end=34
```

## parses: tree

```
Stylesheet[34,34]
```

## prints {"mode":"copy"}: code

```
"/* foo--\nmulti-line\n\n\n\r\n\r\n\n\n\r\n\t\n*/"
```

## prints {"mode":"beautify"}: code

```
"/* foo--\nmulti-line\n\n\n\r\n\r\n\n\n\r\n\t\n*/\n"
```
