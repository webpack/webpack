## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer right-parenthesis[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="x" name[2,3] value[4,13]
      value: Function[4,13] name="sqrt" name[4,8]
        value: Dimension[9,12] name="px" value=4 integer name[10,12] value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  x: sqrt(4px);
}

```

## prints {"mode":"minify"}: code

```
a{x:sqrt(4px)}
```

## prints {"mode":"copy"}: code

```
a{x:sqrt(4px)}
```
