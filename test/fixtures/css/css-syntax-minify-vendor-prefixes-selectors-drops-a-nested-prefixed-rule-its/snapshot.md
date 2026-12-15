## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] colon[14,15] colon[15,16] ident[16,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] colon[52,53] colon[53,54] ident[54,65] left-curly-bracket[65,66] ident[66,71] colon[71,72] ident[72,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="media" name[1,6] block[13,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,52] block[41,52]
      prelude[0]: Colon[14,15] value=":"
      prelude[1]: Colon[15,16] value=":"
      prelude[2]: Ident[16,41] value="-webkit-input-placeholder"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
    rules[1]: QualifiedRule[52,76] block[65,76]
      prelude[0]: Colon[52,53] value=":"
      prelude[1]: Colon[53,54] value=":"
      prelude[2]: Ident[54,65] value="placeholder"
      declarations: Declaration[66,75] name="color" name[66,71] value[72,75]
        value: Ident[72,75] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  ::-webkit-input-placeholder {
    color: red;
  }
  ::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{::-webkit-input-placeholder{color:red}::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@media screen{::-webkit-input-placeholder{color:red}::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{::-webkit-input-placeholder{color:red}::placeholder{color:red}}
```
