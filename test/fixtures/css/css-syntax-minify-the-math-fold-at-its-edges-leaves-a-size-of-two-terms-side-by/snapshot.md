## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] comma[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="width" name[2,7] value[8,31]
      value: Function[8,31] name="calc-size" name[8,17]
        value[0]: Ident[18,22] value="auto"
        value[1]: Comma[22,23] value=","
        value[2]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Dimension[27,30] name="px" value=2 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto,1px 2px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto,1px 2px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(auto,1px 2px)}
```
