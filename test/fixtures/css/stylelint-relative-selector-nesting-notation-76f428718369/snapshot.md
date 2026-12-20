## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] comment[6,15|8,13|6,8]/* whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,20] block[18,20]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Whitespace[15,16] value=" "
      prelude[3]: Ident[16,17] value="a"
      prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & /* foo */ a {
  }
}

```

## prints {"mode":"copy"}: code

```
a { & /* foo */ a {} }
```
