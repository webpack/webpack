## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] whitespace[8,9] delim[9,10] ident[10,11] delim[11,12] whitespace[12,13] right-parenthesis[13,14] whitespace[14,15] ident[15,17] whitespace[17,18] left-parenthesis[18,19] whitespace[19,20] delim[20,21] ident[21,22] delim[22,23] whitespace[23,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="scope" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Whitespace[8,9] value=" "
      value[1]: Delim[9,10] value="."
      value[2]: Ident[10,11] value="a"
      value[3]: Delim[11,12] value="."
      value[4]: Whitespace[12,13] value=" "
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,17] value="to"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,25] value="("
      value[0]: Whitespace[19,20] value=" "
      value[1]: Delim[20,21] value="."
      value[2]: Ident[21,22] value="b"
      value[3]: Delim[22,23] value="."
      value[4]: Whitespace[23,24] value=" "
    prelude[6]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@scope (.a.) to (.b.) {
}

```

## prints {"mode":"minify"}: code

```
@scope(.a.) to (.b.){}
```

## prints {"mode":"copy"}: code

```
@scope ( .a. ) to ( .b. ) {}
```
