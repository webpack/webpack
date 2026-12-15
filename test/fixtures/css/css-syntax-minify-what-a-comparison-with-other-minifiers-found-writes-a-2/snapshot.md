## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] function[22,27|22,26] percentage[27,29|27,28]integer whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transform" name[2,11] value[12,38]
      value: Function[12,38] name="translate" name[12,21]
        value: Function[22,37] name="calc" name[22,26]
          value[0]: Percentage[27,29] value=0 integer value[27,28]
          value[1]: Whitespace[29,30] value=" "
          value[2]: Delim[30,31] value="-"
          value[3]: Whitespace[31,32] value=" "
          value[4]: Dimension[32,36] name="px" value=16 integer name[34,36] value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(calc(0% - 16px));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(-16px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(calc(0% - 16px))}
```
