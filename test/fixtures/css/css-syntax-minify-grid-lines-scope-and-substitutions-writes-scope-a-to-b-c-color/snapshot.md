## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] whitespace[11,12] ident[12,14] whitespace[14,15] left-parenthesis[15,16] delim[16,17] ident[17,18] right-parenthesis[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="scope" name[1,6] block[19,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,11] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,10] value="a"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,14] value="to"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: SimpleBlock[15,19] value="("
      value[0]: Delim[16,17] value="."
      value[1]: Ident[17,18] value="b"
    rules: QualifiedRule[20,33] block[22,33]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="c"
      declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
        value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
@scope (.a) to (.b) {
  .c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.a) to (.b){.c{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.a) to (.b){.c{color:red}}
```

## prints {"mode":"copy"}: code

```
@scope (.a) to (.b){.c{color:red}}
```
