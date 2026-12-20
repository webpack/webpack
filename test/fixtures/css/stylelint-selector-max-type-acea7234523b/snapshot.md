## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="scope" name[1,6] block[14,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,13] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,12] value="foo"
    prelude[2]: Whitespace[13,14] value=" "
    rules: QualifiedRule[16,22] block[20,22]
      prelude[0]: Ident[16,19] value="div"
      prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
@scope (.foo) {
  div {
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.foo){}
```

## prints {"mode":"copy"}: code

```
@scope (.foo) { div {} }
```
