## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] comma[22,23] dimension[23,27|23,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="width" name[2,7] value[8,28]
      value: Function[8,28] name="calc-size" name[8,17]
        value[0]: Ident[18,22] value="auto"
        value[1]: Comma[22,23] value=","
        value[2]: Dimension[23,27] name="px" value=15 integer name[25,27] value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto,15px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto,15px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(auto,15px)}
```
