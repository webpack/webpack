## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] ident[13,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] semicolon[47,48] ident[48,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] delim[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,78] semicolon[78,79] ident[79,85] colon[85,86] number[86,87]integer right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules[0]: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[13,21] name="margin" name[13,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
  rules[1]: QualifiedRule[22,35] block[24,35]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="b"
    declarations: Declaration[25,34] name="padding" name[25,32] value[33,34]
      value: Number[33,34] value=0 integer value[33,34]
  rules[2]: QualifiedRule[35,57] block[37,57]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,37] value="a"
    declarations[0]: Declaration[38,47] name="color" name[38,43] value[44,47]
      value: Ident[44,47] value="red"
    declarations[1]: Declaration[48,56] name="margin" name[48,54] value[55,56]
      value: Number[55,56] value=0 integer value[55,56]
  rules[3]: QualifiedRule[57,66] block[59,66]
    prelude[0]: Delim[57,58] value="."
    prelude[1]: Ident[58,59] value="d"
    declarations: Declaration[60,65] name="top" name[60,63] value[64,65]
      value: Number[64,65] value=0 integer value[64,65]
  rules[4]: QualifiedRule[66,88] block[68,88]
    prelude[0]: Delim[66,67] value="."
    prelude[1]: Ident[67,68] value="c"
    declarations[0]: Declaration[69,78] name="color" name[69,74] value[75,78]
      value: Ident[75,78] value="red"
    declarations[1]: Declaration[79,87] name="margin" name[79,85] value[86,87]
      value: Number[86,87] value=0 integer value[86,87]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  margin: 0;
}
.b {
  padding: 0;
}
.a {
  color: red;
  margin: 0;
}
.d {
  top: 0;
}
.c {
  color: red;
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
.b{padding:0}.a{color:red;margin:0}.d{top:0}.c{color:red;margin:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a,.c{color:red;margin:0}.b{padding:0}.d{top:0}
```

## prints {"mode":"copy"}: code

```
.a{color:red;margin:0}.b{padding:0}.a{color:red;margin:0}.d{top:0}.c{color:red;margin:0}
```
