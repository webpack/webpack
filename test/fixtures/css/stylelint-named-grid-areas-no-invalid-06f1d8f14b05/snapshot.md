## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,24] colon[24,25] whitespace[25,26] comment[26,36|28,34|26,28]/* whitespace[36,40] string[40,42|41,41] whitespace[42,43] comment[43,53|45,51|43,45]/* semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,53] name="grid-template-areas" name[5,24] value[40,42]
      value: String[40,42] value[41,41]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: /* none */ "" /* none */;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:""}
```

## prints {"mode":"copy"}: code

```
a {
	grid-template-areas: /* none */
			"" /* none */;
}
```
