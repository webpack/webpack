## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] comma[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] delim[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="width" name[2,7] value[8,33]
      value: Function[8,33] name="calc-size" name[8,17]
        value[0]: Ident[18,22] value="auto"
        value[1]: Comma[22,23] value=","
        value[2]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Delim[27,28] value="+"
        value[5]: Whitespace[28,29] value=" "
        value[6]: Dimension[29,32] name="em" value=1 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto,1px + 1em);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto,1px + 1em)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(auto,1px + 1em)}
```
