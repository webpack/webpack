## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] ident[9,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] delim[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] ident[40,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] delim[45,46] whitespace[46,47] ident[47,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] delim[52,53] whitespace[53,54] delim[54,55] whitespace[55,56] hash[56,60|57,60]# whitespace[60,61] left-curly-bracket[61,62] whitespace[62,63] ident[63,68] colon[68,69] whitespace[69,70] ident[70,73] semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] whitespace[76,77] right-curly-bracket[77,78] whitespace[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules[0]: QualifiedRule[0,39] block[5,39]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,37] block[12,37]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
      prelude[2]: Ident[9,11] value="h2"
      prelude[3]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,35] block[20,35]
        prelude[0]: Delim[14,15] value="&"
        prelude[1]: Whitespace[15,16] value=" "
        prelude[2]: Delim[16,17] value="+"
        prelude[3]: Whitespace[17,18] value=" "
        prelude[4]: Ident[18,19] value="p"
        prelude[5]: Whitespace[19,20] value=" "
        declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
          value: Ident[29,32] value="red"
  rules[1]: QualifiedRule[40,80] block[43,80]
    prelude[0]: Ident[40,42] value="h1"
    prelude[1]: Whitespace[42,43] value=" "
    rules: QualifiedRule[45,78] block[50,78]
      prelude[0]: Delim[45,46] value="&"
      prelude[1]: Whitespace[46,47] value=" "
      prelude[2]: Ident[47,49] value="h2"
      prelude[3]: Whitespace[49,50] value=" "
      rules: QualifiedRule[52,76] block[61,76]
        prelude[0]: Delim[52,53] value="&"
        prelude[1]: Whitespace[53,54] value=" "
        prelude[2]: Delim[54,55] value="+"
        prelude[3]: Whitespace[55,56] value=" "
        prelude[4]: Hash[56,60] value="baz" id name[57,60]
        prelude[5]: Whitespace[60,61] value=" "
        declarations: Declaration[63,73] name="color" name[63,68] value[70,73]
          value: Ident[70,73] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo {
  & h2 {
    & + p {
      color: red;
    }
  }
}
h1 {
  & h2 {
    & + #baz {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{& h2{&+p{color:red}}}h1{& h2{&+#baz{color:red}}}
```

## prints {"mode":"copy"}: code

```
.foo { & h2 { & + p { color: red; } } } h1 { & h2 { & + #baz { color: red; } } }
```
