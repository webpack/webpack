## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] delim[5,6] ident[6,9] delim[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] delim[30,31] ident[31,34] delim[34,35] ident[35,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,46] colon[46,47] whitespace[47,48] ident[48,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,29] block[14,29]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Delim[5,6] value="."
    prelude[3]: Ident[6,9] value="bar"
    prelude[4]: Delim[9,10] value="."
    prelude[5]: Ident[10,13] value="baz"
    prelude[6]: Whitespace[13,14] value=" "
    declarations: Declaration[16,26] name="color" name[16,21] value[23,26]
      value: Ident[23,26] value="red"
  rules[1]: QualifiedRule[30,54] block[39,54]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,34] value="baz"
    prelude[2]: Delim[34,35] value="."
    prelude[3]: Ident[35,38] value="bar"
    prelude[4]: Whitespace[38,39] value=" "
    declarations: Declaration[41,51] name="color" name[41,46] value[48,51]
      value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
#foo .bar.baz {
  color: red;
}
.baz.bar {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#foo .bar.baz,.baz.bar{color:red}
```

## prints {"mode":"copy"}: code

```
#foo .bar.baz { color: red; } .baz.bar { color: red; }
```
