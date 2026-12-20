## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] dimension[22,27|22,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="transform" name[2,11] value[12,28]
      value: Function[12,28] name="translate" name[12,21]
        value: Dimension[22,27] name="px" value=-16 integer name[25,27] value[22,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(-16px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(-16px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(-16px)}
```
