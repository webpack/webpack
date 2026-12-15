## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] at-keyword[5,11|6,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,20] ident[20,25] colon[25,26] whitespace[26,27] ident[27,30] semicolon[30,31] whitespace[31,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[5,34] name="media" name[6,11] block[16,34]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: Ident[12,15] value="all"
      prelude[2]: Whitespace[15,16] value=" "
      declarations: Declaration[20,30] name="color" name[20,25] value[27,30]
        value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media all{color:red}}
```

## prints {"mode":"copy"}: code

```
a {
	@media all {
		color: red;
	}
}
```
