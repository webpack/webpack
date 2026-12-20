## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] number[14,17]number whitespace[17,18] delim[18,19] whitespace[19,20] percentage[20,24|20,23]integer whitespace[24,25] delim[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="top" name[4,7] value[9,32]
      value: Function[9,32] name="calc" name[9,13]
        value[0]: Number[14,17] value=0.3 value[14,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="*"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Percentage[20,24] value=100 integer value[20,23]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Delim[25,26] value="+"
        value[7]: Whitespace[26,27] value=" "
        value[8]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(0.3 * 100% + 10px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(30% + 10px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(0.3 * 100% + 10px); }
```
