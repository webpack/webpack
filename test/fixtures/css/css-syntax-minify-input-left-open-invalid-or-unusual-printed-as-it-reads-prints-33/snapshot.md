## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] at-keyword[18,24|19,24] whitespace[24,25] left-parenthesis[25,26] delim[26,27] ident[27,28] right-parenthesis[28,29] left-curly-bracket[29,30] ident[30,31] whitespace[31,32] ident[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: AtRule[0,18] name="scope" name[1,6] block[11,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,11] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,10] value="x"
    rules: QualifiedRule[12,17] block[15,17]
      prelude[0]: Ident[12,13] value="b"
      prelude[1]: Whitespace[13,14] value=" "
      prelude[2]: Ident[14,15] value="c"
  rules[1]: AtRule[18,36] name="scope" name[19,24] block[29,36]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: SimpleBlock[25,29] value="("
      value[0]: Delim[26,27] value="."
      value[1]: Ident[27,28] value="x"
    rules: QualifiedRule[30,35] block[33,35]
      prelude[0]: Ident[30,31] value="b"
      prelude[1]: Whitespace[31,32] value=" "
      prelude[2]: Ident[32,33] value="c"
```

## prints {"mode":"beautify"}: code

```
@scope (.x) {
  b c {
  }
}
@scope (.x) {
  b c {
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.x){}@scope(.x){}
```

## prints {"mergeDistantRules":true,"as":"block-contents","mode":"minify"}: code

```
@scope(.x){}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
@scope(.x){}@scope(.x){}
```

## prints {"mode":"copy"}: code

```
@scope (.x){b c{}}@scope (.x){b c{}}
```
