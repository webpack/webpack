## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] whitespace[11,12] ident[12,19] whitespace[19,20] colon[20,21] whitespace[21,22] ident[22,26] whitespace[26,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="supports" name[1,9] block[28,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,28] value="("
      value[0]: Whitespace[11,12] value=" "
      value[1]: Ident[12,19] value="display"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Colon[20,21] value=":"
      value[4]: Whitespace[21,22] value=" "
      value[5]: Ident[22,26] value="grid"
      value[6]: Whitespace[26,27] value=" "
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports ( display : grid ) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@supports(display:grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports ( display : grid ){a{color:red}}
```
