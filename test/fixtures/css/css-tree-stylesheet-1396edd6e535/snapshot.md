## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* end=11
```

## parses: tree

```
Stylesheet[11,11]
```

## prints {"mode":"beautify"}: code

```
"/*!te\r\nst*/\n"
```

## prints {"mode":"minify"}: code

```
"/*!te\r\nst*/"
```

## prints {"mode":"copy"}: code

```
"/*!te\r\nst*/"
```
