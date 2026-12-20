## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] comma[22,23] ident[23,27] whitespace[27,28] delim[28,29] whitespace[29,30] dimension[30,34|30,32|32,34]integer right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="width" name[2,7] value[8,35]
      value: Function[8,35] name="calc-size" name[8,17]
        value[0]: Ident[18,22] value="auto"
        value[1]: Comma[22,23] value=","
        value[2]: Ident[23,27] value="size"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Delim[28,29] value="+"
        value[5]: Whitespace[29,30] value=" "
        value[6]: Dimension[30,34] name="px" value=10 integer name[32,34] value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto,size + 10px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto,size + 10px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(auto,size + 10px)}
```
