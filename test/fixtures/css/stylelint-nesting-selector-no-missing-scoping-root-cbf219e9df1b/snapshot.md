## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] delim[12,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,17] name="scope" name[5,10] block[15,17]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: SimpleBlock[11,14] value="("
        value: Delim[12,13] value="&"
      prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @scope (&) {
  }
}

```

## prints {"mode":"minify"}: code

```
a{@scope(&){}}
```

## prints {"mode":"copy"}: code

```
a { @scope (&) {} }
```
