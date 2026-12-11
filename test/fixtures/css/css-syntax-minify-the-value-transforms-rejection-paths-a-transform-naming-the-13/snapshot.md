## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] percentage[22,26|22,25]number comma[26,27] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="transform" name[2,11] value[12,31]
      value: Function[12,31] name="translate" name[12,21]
        value[0]: Percentage[22,26] value=0 value[22,25]
        value[1]: Comma[26,27] value=","
        value[2]: Dimension[27,30] name="px" value=5 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(0.0%,5px);
}
```

## prints {"mode":"minify"}: code

```
a{transform:translateY(5px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(0.0%,5px)}
```
