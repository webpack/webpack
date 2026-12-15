## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,7] ident[7,8] comma[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] delim[12,13] whitespace[13,14] delim[14,15] ident[15,18] comma[18,19] whitespace[19,20] hash[20,24|21,24]# whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,30] hash[30,34|31,34]# comma[34,35] whitespace[35,39] delim[39,40] ident[40,43] whitespace[43,48] ident[48,49] comma[49,50] ident[50,51] delim[51,52] delim[52,53] ident[53,56] whitespace[56,57] left-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,27] block[25,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,7] value="   "
    prelude[3]: Ident[7,8] value="a"
    prelude[4]: Comma[8,9] value=","
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Ident[10,11] value="b"
    prelude[7]: Whitespace[11,12] value="\t"
    prelude[8]: Delim[12,13] value=">"
    prelude[9]: Whitespace[13,14] value=" "
    prelude[10]: Delim[14,15] value="."
    prelude[11]: Ident[15,18] value="bar"
    prelude[12]: Comma[18,19] value=","
    prelude[13]: Whitespace[19,20] value="\n"
    prelude[14]: Hash[20,24] value="baz" id name[21,24]
    prelude[15]: Whitespace[24,25] value=" "
  rules[1]: QualifiedRule[30,59] block[57,59]
    prelude[0]: Hash[30,34] value="baz" id name[31,34]
    prelude[1]: Comma[34,35] value=","
    prelude[2]: Whitespace[35,39] value="\n\n  "
    prelude[3]: Delim[39,40] value="."
    prelude[4]: Ident[40,43] value="foo"
    prelude[5]: Whitespace[43,48] value="     "
    prelude[6]: Ident[48,49] value="a"
    prelude[7]: Comma[49,50] value=","
    prelude[8]: Ident[50,51] value="b"
    prelude[9]: Delim[51,52] value=">"
    prelude[10]: Delim[52,53] value="."
    prelude[11]: Ident[53,56] value="bar"
    prelude[12]: Whitespace[56,57] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo a,
b > .bar,
#baz {
}
#baz,
.foo a,
b > .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo   a, b	> .bar,
#baz {}
  #baz,

  .foo     a,b>.bar {}
```
