## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] function[14,19|14,18] dimension[19,22|19,20|20,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] number[25,26]integer right-parenthesis[26,27] whitespace[27,28] delim[28,29] whitespace[29,30] number[30,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="top" name[4,7] value[9,32]
      value: Function[9,32] name="calc" name[9,13]
        value[0]: Function[14,27] name="calc" name[14,18]
          value[0]: Dimension[19,22] name="em" value=1 integer name[20,22] value[19,20]
          value[1]: Whitespace[22,23] value=" "
          value[2]: Delim[23,24] value="*"
          value[3]: Whitespace[24,25] value=" "
          value[4]: Number[25,26] value=2 integer value[25,26]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Delim[28,29] value="/"
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,31] value=3 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(calc(1em * 2) / 3);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(2em/3)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(calc(1em * 2) / 3); }
```
