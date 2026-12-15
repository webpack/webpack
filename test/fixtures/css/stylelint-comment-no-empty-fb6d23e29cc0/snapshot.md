## tokenizes: tokens

```
whitespace[0,2] comment[2,8|4,6|2,4]/* end=8
```

## parses: tree

```
Stylesheet[0,8]
```

## prints {"mode":"copy"}: code

```
"\n /*\r\n*/"
```

## prints {"mode":"beautify"}: code

```
"/*\r\n*/\n"
```
