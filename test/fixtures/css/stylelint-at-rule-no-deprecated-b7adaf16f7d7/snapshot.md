## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,9|5,9] whitespace[9,10] delim[10,11] ident[11,14] whitespace[14,15] comment[15,28|17,26|15,17]/* whitespace[28,29] delim[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,33] name="nest" name[5,9] block[31,33]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Delim[10,11] value="."
      prelude[2]: Ident[11,14] value="foo"
      prelude[3]: Whitespace[14,15] value=" "
      prelude[4]: Whitespace[28,29] value=" "
      prelude[5]: Delim[29,30] value="&"
      prelude[6]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @nest .foo /* comment */ & {
  }
}

```

## prints {"mode":"minify"}: code

```
a{@nest .foo &{}}
```

## prints {"mode":"copy"}: code

```
a { @nest .foo /* comment */ & {} }
```
