## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] ident[9,10] whitespace[10,11] delim[11,12] whitespace[12,13] delim[13,14] ident[14,15] whitespace[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Delim[6,7] value=">"
    prelude[7]: Whitespace[7,8] value=" "
    prelude[8]: Delim[8,9] value="."
    prelude[9]: Ident[9,10] value="c"
    prelude[10]: Whitespace[10,11] value=" "
    prelude[11]: Delim[11,12] value="+"
    prelude[12]: Whitespace[12,13] value=" "
    prelude[13]: Delim[13,14] value="."
    prelude[14]: Ident[14,15] value="d"
    prelude[15]: Whitespace[15,16] value=" "
    prelude[16]: Delim[16,17] value="~"
    prelude[17]: Whitespace[17,18] value=" "
    prelude[18]: Delim[18,19] value="."
    prelude[19]: Ident[19,20] value="e"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b > .c + .d ~ .e {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b>.c+.d~.e{color:red}
```

## prints {"mode":"copy"}: code

```
.a .b > .c + .d ~ .e{color:red}
```
