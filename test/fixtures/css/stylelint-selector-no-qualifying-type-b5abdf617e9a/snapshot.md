## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,15] ident[15,16] hash[16,19|17,19]# whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[4,27]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[7,25] block[11,25]
      prelude[0]: Ident[7,10] value="div"
      prelude[1]: Whitespace[10,11] value=" "
      rules: QualifiedRule[15,22] block[20,22]
        prelude[0]: Ident[15,16] value="a"
        prelude[1]: Hash[16,19] value="id" id name[17,19]
        prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
div {
  div {
    a#id {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
div {
	div {
		a#id {}
	}
}
```
