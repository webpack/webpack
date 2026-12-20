## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,25]integer right-parenthesis[25,26] whitespace[26,27] function[27,32|27,31] dimension[32,35|32,33|33,35]integer whitespace[35,36] delim[36,37] whitespace[37,38] number[38,39]integer right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="padding" name[4,11] value[13,40]
      value[0]: Function[13,26] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="/"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=2 integer value[24,25]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Function[27,40] name="calc" name[27,31]
        value[0]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
        value[1]: Whitespace[35,36] value=" "
        value[2]: Delim[36,37] value="/"
        value[3]: Whitespace[37,38] value=" "
        value[4]: Number[38,39] value=2 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1px / 2) calc(1px / 2);
}

```

## prints {"mode":"minify"}: code

```
a{padding:.5px}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1px / 2) calc(1px / 2); }
```
