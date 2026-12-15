## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] colon[14,15] colon[15,16] ident[16,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,63] right-curly-bracket[63,64] colon[64,65] colon[65,66] ident[66,77] left-curly-bracket[77,78] ident[78,83] colon[83,84] ident[84,87] right-curly-bracket[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: AtRule[0,89] name="media" name[1,6] block[13,89]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,52] block[41,52]
      prelude[0]: Colon[14,15] value=":"
      prelude[1]: Colon[15,16] value=":"
      prelude[2]: Ident[16,41] value="-webkit-input-placeholder"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
    rules[1]: QualifiedRule[52,64] block[53,64]
      prelude: Ident[52,53] value="a"
      declarations: Declaration[54,63] name="color" name[54,59] value[60,63]
        value: Ident[60,63] value="red"
    rules[2]: QualifiedRule[64,88] block[77,88]
      prelude[0]: Colon[64,65] value=":"
      prelude[1]: Colon[65,66] value=":"
      prelude[2]: Ident[66,77] value="placeholder"
      declarations: Declaration[78,87] name="color" name[78,83] value[84,87]
        value: Ident[84,87] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  ::-webkit-input-placeholder {
    color: red;
  }
  a {
    color: red;
  }
  ::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{::-webkit-input-placeholder{color:red}a{color:red}::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{a{color:red}::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{::-webkit-input-placeholder{color:red}a{color:red}::placeholder{color:red}}
```
