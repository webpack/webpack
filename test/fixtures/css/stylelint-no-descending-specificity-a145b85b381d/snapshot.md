## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] delim[25,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,24] block[9,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="m"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="hover"
    prelude[4]: Whitespace[8,9] value=" "
    declarations: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[25,43] block[28,43]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,27] value="b"
    prelude[2]: Whitespace[27,28] value=" "
    declarations: Declaration[30,40] name="color" name[30,35] value[37,40]
      value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
.m:hover {
  color: red;
}
.b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.b,.m:hover{color:red}
```

## prints {"mode":"copy"}: code

```
.m:hover { color: red; } .b { color: red; }
```
