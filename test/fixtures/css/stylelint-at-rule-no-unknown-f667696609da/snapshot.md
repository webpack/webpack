## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,39] colon[39,40] whitespace[40,41] ident[41,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="supports" name[1,9] block[25,51]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,16] value="--foo"
      value[1]: Colon[16,17] value=":"
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,23] value="green"
    prelude[2]: Whitespace[24,25] value=" "
    rules: QualifiedRule[27,49] block[32,49]
      prelude[0]: Ident[27,31] value="body"
      prelude[1]: Whitespace[31,32] value=" "
      declarations: Declaration[34,46] name="color" name[34,39] value[41,46]
        value: Ident[41,46] value="green"
```

## prints {"mode":"beautify"}: code

```
@supports (--foo: green) {
  body {
    color: green;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(--foo:green){body{color:green}}
```

## prints {"mode":"copy"}: code

```
@supports (--foo: green) { body { color: green; } }
```
