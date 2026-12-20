## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] comma[22,23] dimension[23,27|23,25|25,27]integer whitespace[27,28] delim[28,29] whitespace[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="width" name[2,7] value[8,34]
      value: Function[8,34] name="calc-size" name[8,17]
        value[0]: Ident[18,22] value="auto"
        value[1]: Comma[22,23] value=","
        value[2]: Dimension[23,27] name="px" value=10 integer name[25,27] value[23,25]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Delim[28,29] value="+"
        value[5]: Whitespace[29,30] value=" "
        value[6]: Dimension[30,33] name="px" value=5 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto,10px + 5px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto,15px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(auto,10px + 5px)}
```
