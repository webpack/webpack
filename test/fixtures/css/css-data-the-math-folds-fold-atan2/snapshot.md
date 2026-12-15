## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,15|9,14] dimension[15,18|15,16|16,18]integer comma[18,19] dimension[19,23|19,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="rotate" name[2,8] value[9,24]
      value: Function[9,24] name="atan2" name[9,14]
        value[0]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
        value[1]: Comma[18,19] value=","
        value[2]: Dimension[19,23] name="px" value=-1 integer name[21,23] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  rotate: atan2(1px, -1px);
}

```

## prints {"mode":"minify"}: code

```
a{rotate:135deg}
```

## prints {"mode":"copy"}: code

```
a{rotate:atan2(1px,-1px)}
```
