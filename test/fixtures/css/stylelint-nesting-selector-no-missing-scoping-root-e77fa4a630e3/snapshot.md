## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] delim[12,13] right-parenthesis[13,14] whitespace[14,15] ident[15,17] whitespace[17,18] left-parenthesis[18,19] delim[19,20] ident[20,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,27] name="scope" name[5,10] block[25,27]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: SimpleBlock[11,14] value="("
        value: Delim[12,13] value="&"
      prelude[2]: Whitespace[14,15] value=" "
      prelude[3]: Ident[15,17] value="to"
      prelude[4]: Whitespace[17,18] value=" "
      prelude[5]: SimpleBlock[18,24] value="("
        value[0]: Delim[19,20] value="."
        value[1]: Ident[20,23] value="foo"
      prelude[6]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @scope (&) to (.foo) {
  }
}

```

## prints {"mode":"minify"}: code

```
a{@scope(&) to (.foo){}}
```

## prints {"mode":"copy"}: code

```
a { @scope (&) to (.foo) {} }
```
