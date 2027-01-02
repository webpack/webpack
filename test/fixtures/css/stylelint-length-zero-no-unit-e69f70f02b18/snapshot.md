## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] delim[28,29] whitespace[29,30] number[30,31]integer right-parenthesis[31,32] right-parenthesis[32,33] whitespace[33,34] number[34,35]integer whitespace[35,36] function[36,41|36,40] dimension[41,44|41,42|42,44]integer right-parenthesis[44,45] whitespace[45,46] number[46,47]integer whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="padding" name[4,11] value[13,47]
      value[0]: Function[13,32] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="in" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="+"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Dimension[24,27] name="in" value=0 integer name[25,27] value[24,25]
        value[5]: Whitespace[27,28] value=" "
        value[6]: Delim[28,29] value="*"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Number[30,31] value=2 integer value[30,31]
      value[1]: RightParenthesis[32,33] value=")"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Number[34,35] value=0 integer value[34,35]
      value[4]: Whitespace[35,36] value=" "
      value[5]: Function[36,45] name="calc" name[36,40]
        value: Dimension[41,44] name="px" value=0 integer name[42,44] value[41,42]
      value[6]: Whitespace[45,46] value=" "
      value[7]: Number[46,47] value=0 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1in + 0in * 2)) 0 calc(0px) 0;
}

```

## prints {"mode":"minify"}: code

```
a{padding:1in)0 0 0}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1in + 0in * 2)) 0 calc(0px) 0 }
```
