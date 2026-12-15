## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,9|5,9] whitespace[9,10] delim[10,11] ident[11,14] whitespace[14,15] delim[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,19] name="nest" name[5,9] block[17,19]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Delim[10,11] value="."
      prelude[2]: Ident[11,14] value="foo"
      prelude[3]: Whitespace[14,15] value=" "
      prelude[4]: Delim[15,16] value="&"
      prelude[5]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @nest .foo & {
  }
}

```

## prints {"mode":"minify"}: code

```
a{@nest .foo &{}}
```

## prints {"mode":"copy"}: code

```
a { @nest .foo & {} }
```
