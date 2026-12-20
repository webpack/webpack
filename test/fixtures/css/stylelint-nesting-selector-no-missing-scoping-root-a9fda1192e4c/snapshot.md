## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] delim[12,13] ident[13,16] right-parenthesis[16,17] whitespace[17,18] ident[18,20] whitespace[20,21] left-parenthesis[21,22] delim[22,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,27] name="scope" name[5,10] block[25,27]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: SimpleBlock[11,17] value="("
        value[0]: Delim[12,13] value="."
        value[1]: Ident[13,16] value="foo"
      prelude[2]: Whitespace[17,18] value=" "
      prelude[3]: Ident[18,20] value="to"
      prelude[4]: Whitespace[20,21] value=" "
      prelude[5]: SimpleBlock[21,24] value="("
        value: Delim[22,23] value="&"
      prelude[6]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @scope (.foo) to (&) {
  }
}

```

## prints {"mode":"minify"}: code

```
a{@scope(.foo) to (&){}}
```

## prints {"mode":"copy"}: code

```
a { @scope (.foo) to (&) {} }
```
