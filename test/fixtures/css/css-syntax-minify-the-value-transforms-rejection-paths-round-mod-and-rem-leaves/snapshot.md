## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,12|8,10|10,12]integer comma[12,13] dimension[13,17|13,15|15,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="mod" name[4,7]
        value[0]: Dimension[8,12] name="px" value=10 integer name[10,12] value[8,10]
        value[1]: Comma[12,13] value=","
        value[2]: Dimension[13,17] name="px" value=-2 integer name[15,17] value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: mod(10px, -2px);
}

```

## prints {"mode":"minify"}: code

```
a{x:mod(10px,-2px)}
```

## prints {"mode":"copy"}: code

```
a{x:mod(10px,-2px)}
```
