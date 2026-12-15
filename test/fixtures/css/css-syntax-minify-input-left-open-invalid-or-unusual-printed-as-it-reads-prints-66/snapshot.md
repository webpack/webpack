## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,19|9,10|10,19]integer semicolon[19,20] ident[20,30] colon[30,31] dimension[31,34|31,32|32,34]integer end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="margin" name[2,8] value[9,19]
      value: Dimension[9,19] name="pmportant" value=1 integer name[10,19] value[9,10]
    declarations[1]: Declaration[20,34] name="margin-top" name[20,30] value[31,34]
      value: Dimension[31,34] name="px" value=2 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1pmportant;
  margin-top: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1pmportant;margin-top:2px}
```

## prints {"environment":{"browsers":["firefox 120"]},"mode":"minify"}: code

```
a{margin:1pmportant;margin-top:2px}
```

## prints {"mode":"copy"}: code

```
a{margin:1pmportant;margin-top:2px
```
