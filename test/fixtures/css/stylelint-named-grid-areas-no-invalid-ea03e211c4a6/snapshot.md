## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,24] colon[24,25] whitespace[25,26] comment[26,41|28,39|26,28]/* whitespace[41,42] ident[42,46] whitespace[46,47] comment[47,63|49,61|47,49]/* semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[2,66]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,63] name="grid-template-areas" name[5,24] value[42,46]
      value: Ident[42,46] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: /* "comment" */ none /* "comment " */;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a {
	grid-template-areas: /* "comment" */ none /* "comment " */;
}
```
