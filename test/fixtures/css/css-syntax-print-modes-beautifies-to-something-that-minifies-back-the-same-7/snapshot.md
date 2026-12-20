## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] delim[19,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="supports" name[1,9] block[15,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    rules: QualifiedRule[16,38] block[18,38]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      rules: QualifiedRule[19,37] block[26,37]
        prelude[0]: Delim[19,20] value="&"
        prelude[1]: Colon[20,21] value=":"
        prelude[2]: Ident[21,26] value="hover"
        declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
          value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) {
  .a {
    &:hover {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b){.a{&:hover{color:red}}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b){.a{&:hover{color:red}}}
```
