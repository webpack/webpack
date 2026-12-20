## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,23] colon[23,24] whitespace[24,25] ident[25,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,35] name="media" name[5,10] block[18,35]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,17] value="screen"
      prelude[2]: Whitespace[17,18] value=" "
      declarations: Declaration[20,32] name="top" name[20,23] value[25,32]
        value: Ident[25,32] value="unknown"
```

## prints {"mode":"beautify"}: code

```
a {
  @media screen {
    top: unknown;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media screen{top:unknown}}
```

## prints {"mode":"copy"}: code

```
a { @media screen { top: unknown; } }
```
