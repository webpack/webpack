## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] ident[14,17] semicolon[17,18] whitespace[18,19] at-keyword[19,24|20,24] whitespace[24,25] delim[25,26] ident[26,32] whitespace[32,33] delim[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,42] colon[42,43] whitespace[43,44] ident[44,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[5,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,17] name="color" name[7,12] value[14,17]
      value: Ident[14,17] value="red"
    rules: AtRule[19,51] name="nest" name[20,24] block[35,51]
      prelude[0]: Whitespace[24,25] value=" "
      prelude[1]: Delim[25,26] value="."
      prelude[2]: Ident[26,32] value="parent"
      prelude[3]: Whitespace[32,33] value=" "
      prelude[4]: Delim[33,34] value="&"
      prelude[5]: Whitespace[34,35] value=" "
      declarations: Declaration[37,48] name="color" name[37,42] value[44,48]
        value: Ident[44,48] value="blue"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: red;
  @nest .parent & {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{color:red;@nest .parent &{color:blue}}
```

## prints {"mode":"copy"}: code

```
.foo { color: red; @nest .parent & { color: blue; } }
```
