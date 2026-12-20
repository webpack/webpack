## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,13] ident[13,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[5,23] block[9,23]
      prelude[0]: Ident[5,8] value="DIV"
      prelude[1]: Whitespace[8,9] value=" "
      rules: QualifiedRule[13,20] block[18,20]
        prelude[0]: Ident[13,17] value="span"
        prelude[1]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  DIV {
    span {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
a {
	DIV {
		span {}
	}
}
```
