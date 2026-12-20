## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,13|8,11|11,13]integer semicolon[13,14] ident[14,19] colon[19,20] function[20,25|20,24] percentage[25,29|25,28]integer whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="width" name[2,7] value[8,13]
      value: Dimension[8,13] name="px" value=100 integer name[11,13] value[8,11]
    declarations[1]: Declaration[14,36] name="width" name[14,19] value[20,36]
      value: Function[20,36] name="calc" name[20,24]
        value[0]: Percentage[25,29] value=100 integer value[25,28]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Delim[30,31] value="-"
        value[3]: Whitespace[31,32] value=" "
        value[4]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 100px;
  width: calc(100% - 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:100px;width:calc(100% - 1px)}
```

## prints {"mode":"copy"}: code

```
a{width:100px;width:calc(100% - 1px)}
```
