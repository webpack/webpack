## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] number[14,17]number whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,25|20,23|23,25]integer whitespace[25,26] delim[26,27] whitespace[27,28] dimension[28,32|28,30|30,32]integer right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="top" name[4,7] value[9,33]
      value: Function[9,33] name="calc" name[9,13]
        value[0]: Number[14,17] value=0.3 value[14,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="*"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Dimension[20,25] name="vh" value=100 integer name[23,25] value[20,23]
        value[5]: Whitespace[25,26] value=" "
        value[6]: Delim[26,27] value="+"
        value[7]: Whitespace[27,28] value=" "
        value[8]: Dimension[28,32] name="px" value=15 integer name[30,32] value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(0.3 * 100vh + 15px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(30vh + 15px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(0.3 * 100vh + 15px); }
```
