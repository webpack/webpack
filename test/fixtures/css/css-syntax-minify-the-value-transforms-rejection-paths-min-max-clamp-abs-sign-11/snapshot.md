## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,12|8,11]integer comma[12,13] dimension[13,18|13,16|16,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="x" name[2,3] value[4,19]
      value: Function[4,19] name="min" name[4,7]
        value[0]: Percentage[8,12] value=100 integer value[8,11]
        value[1]: Comma[12,13] value=","
        value[2]: Dimension[13,18] name="px" value=500 integer name[16,18] value[13,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: min(100%, 500px);
}

```

## prints {"mode":"minify"}: code

```
a{x:min(100%,500px)}
```

## prints {"mode":"copy"}: code

```
a{x:min(100%,500px)}
```
