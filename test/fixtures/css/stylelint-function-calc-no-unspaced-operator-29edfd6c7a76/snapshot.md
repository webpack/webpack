## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] function[18,23|18,22] dimension[23,26|23,24|24,26]integer whitespace[26,27] delim[27,28] whitespace[28,29] number[29,30]integer right-parenthesis[30,31] whitespace[31,32] delim[32,33] whitespace[33,34] number[34,35]integer right-parenthesis[35,36] whitespace[36,37] function[37,42|37,41] function[42,47|42,46] dimension[47,50|47,48|48,50]integer whitespace[50,51] delim[51,52] whitespace[52,53] number[53,54]integer right-parenthesis[54,55] whitespace[55,56] delim[56,57] whitespace[57,58] number[58,59]integer right-parenthesis[59,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,60] name="padding" name[4,11] value[13,60]
      value[0]: Function[13,36] name="calc" name[13,17]
        value[0]: Function[18,31] name="calc" name[18,22]
          value[0]: Dimension[23,26] name="em" value=1 integer name[24,26] value[23,24]
          value[1]: Whitespace[26,27] value=" "
          value[2]: Delim[27,28] value="*"
          value[3]: Whitespace[28,29] value=" "
          value[4]: Number[29,30] value=2 integer value[29,30]
        value[1]: Whitespace[31,32] value=" "
        value[2]: Delim[32,33] value="/"
        value[3]: Whitespace[33,34] value=" "
        value[4]: Number[34,35] value=3 integer value[34,35]
      value[1]: Whitespace[36,37] value=" "
      value[2]: Function[37,60] name="calc" name[37,41]
        value[0]: Function[42,55] name="calc" name[42,46]
          value[0]: Dimension[47,50] name="em" value=1 integer name[48,50] value[47,48]
          value[1]: Whitespace[50,51] value=" "
          value[2]: Delim[51,52] value="*"
          value[3]: Whitespace[52,53] value=" "
          value[4]: Number[53,54] value=2 integer value[53,54]
        value[1]: Whitespace[55,56] value=" "
        value[2]: Delim[56,57] value="/"
        value[3]: Whitespace[57,58] value=" "
        value[4]: Number[58,59] value=3 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(calc(1em * 2) / 3) calc(calc(1em * 2) / 3);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(2em/3)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(calc(1em * 2) / 3) calc(calc(1em * 2) / 3); }
```
