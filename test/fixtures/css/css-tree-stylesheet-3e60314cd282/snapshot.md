## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* end=10
```

## parses: tree

```
Stylesheet[10,10]
```

## prints {"mode":"beautify"}: code

```
"/*!te\rst*/\n"
```

## prints {"mode":"minify"}: code

```
"/*!te\rst*/"
```

## prints {"mode":"copy"}: code

```
"/*!te\rst*/"
```
