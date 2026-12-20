## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] comment[6,15|8,13|6,8]/* whitespace[15,16] colon[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,24] block[22,24]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Whitespace[15,16] value=" "
      prelude[3]: Colon[16,17] value=":"
      prelude[4]: Ident[17,21] value="host"
      prelude[5]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & /* foo */ :host {
  }
}

```

## prints {"mode":"copy"}: code

```
a { & /* foo */ :host {} }
```
