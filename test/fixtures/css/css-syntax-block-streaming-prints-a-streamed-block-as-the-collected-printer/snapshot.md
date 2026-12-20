## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] semicolon[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] delim[32,33] whitespace[33,34] delim[34,35] ident[35,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] delim[48,49] whitespace[49,50] delim[50,51] ident[51,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,63] right-curly-bracket[63,64] delim[64,65] whitespace[65,66] delim[66,67] ident[67,69] left-curly-bracket[69,70] ident[70,75] colon[75,76] ident[76,79] right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[5,81]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
    rules[0]: QualifiedRule[16,32] block[21,32]
      prelude[0]: Delim[16,17] value="&"
      prelude[1]: Whitespace[17,18] value=" "
      prelude[2]: Delim[18,19] value="."
      prelude[3]: Ident[19,21] value="n0"
      declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
        value: Ident[28,31] value="red"
    rules[1]: QualifiedRule[32,48] block[37,48]
      prelude[0]: Delim[32,33] value="&"
      prelude[1]: Whitespace[33,34] value=" "
      prelude[2]: Delim[34,35] value="."
      prelude[3]: Ident[35,37] value="n1"
      declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
    rules[2]: QualifiedRule[48,64] block[53,64]
      prelude[0]: Delim[48,49] value="&"
      prelude[1]: Whitespace[49,50] value=" "
      prelude[2]: Delim[50,51] value="."
      prelude[3]: Ident[51,53] value="n2"
      declarations: Declaration[54,63] name="color" name[54,59] value[60,63]
        value: Ident[60,63] value="red"
    rules[3]: QualifiedRule[64,80] block[69,80]
      prelude[0]: Delim[64,65] value="&"
      prelude[1]: Whitespace[65,66] value=" "
      prelude[2]: Delim[66,67] value="."
      prelude[3]: Ident[67,69] value="n3"
      declarations: Declaration[70,79] name="color" name[70,75] value[76,79]
        value: Ident[76,79] value="red"
```

## prints {"mode":"beautify"}: code

```
.root {
  color: red;
  & .n0 {
    color: red;
  }
  & .n1 {
    color: red;
  }
  & .n2 {
    color: red;
  }
  & .n3 {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.root{color:red;& .n0,& .n1,& .n2,& .n3{color:red}}
```

## prints {"mode":"copy"}: code

```
.root{color:red;& .n0{color:red}& .n1{color:red}& .n2{color:red}& .n3{color:red}}
```
