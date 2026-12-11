## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] whitespace[19,20] ident[20,24] right-parenthesis[24,25] whitespace[25,26] ident[26,28] whitespace[28,29] left-parenthesis[29,30] whitespace[30,31] ident[31,34] whitespace[34,35] left-parenthesis[35,36] whitespace[36,37] ident[37,44] colon[44,45] whitespace[45,46] ident[46,50] whitespace[50,51] right-parenthesis[51,52] whitespace[52,53] right-parenthesis[53,54] left-curly-bracket[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="supports" name[1,9] block[54,68]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Ident[20,24] value="grid"
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,28] value="or"
    prelude[4]: Whitespace[28,29] value=" "
    prelude[5]: SimpleBlock[29,54] value="("
      value[0]: Whitespace[30,31] value=" "
      value[1]: Ident[31,34] value="not"
      value[2]: Whitespace[34,35] value=" "
      value[3]: SimpleBlock[35,52] value="("
        value[0]: Whitespace[36,37] value=" "
        value[1]: Ident[37,44] value="display"
        value[2]: Colon[44,45] value=":"
        value[3]: Whitespace[45,46] value=" "
        value[4]: Ident[46,50] value="flex"
        value[5]: Whitespace[50,51] value=" "
      value[4]: Whitespace[52,53] value=" "
    rules: QualifiedRule[55,67] block[56,67]
      prelude: Ident[55,56] value="a"
      declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
        value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) or ( not ( display: flex ) ) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@supports(display:grid) or (not (display:flex)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display: grid) or ( not ( display: flex ) ){a{color:red}}
```
