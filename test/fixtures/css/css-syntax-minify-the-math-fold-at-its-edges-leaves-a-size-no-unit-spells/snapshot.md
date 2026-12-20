## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] comma[22,23] dimension[23,29|23,27|27,29]number whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,38|32,36|36,38]number right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="width" name[2,7] value[8,39]
      value: Function[8,39] name="calc-size" name[8,17]
        value[0]: Ident[18,22] value="auto"
        value[1]: Comma[22,23] value=","
        value[2]: Dimension[23,29] name="px" value=1e-7 name[27,29] value[23,27]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Delim[30,31] value="+"
        value[5]: Whitespace[31,32] value=" "
        value[6]: Dimension[32,38] name="px" value=1e-7 name[36,38] value[32,36]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto,1e-7px + 1e-7px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto,1e-7px + 1e-7px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(auto,1e-7px + 1e-7px)}
```
