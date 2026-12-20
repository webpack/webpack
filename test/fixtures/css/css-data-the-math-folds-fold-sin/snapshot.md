## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] function[13,17|13,16] dimension[17,22|17,19|19,22]integer right-parenthesis[22,23] delim[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="width" name[2,7] value[8,28]
      value: Function[8,28] name="calc" name[8,12]
        value[0]: Function[13,23] name="sin" name[13,16]
          value: Dimension[17,22] name="deg" value=90 integer name[19,22] value[17,19]
        value[1]: Delim[23,24] value="*"
        value[2]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(sin(90deg) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:1px}
```

## prints {"mode":"copy"}: code

```
a{width:calc(sin(90deg)*1px)}
```
