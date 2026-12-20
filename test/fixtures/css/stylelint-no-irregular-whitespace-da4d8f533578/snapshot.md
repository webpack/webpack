## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] comment[25,41|27,39|25,27]/* whitespace[41,42] ident[42,46] whitespace[46,47] comment[47,64|49,62|47,49]/* semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,64] name="grid-template-areas" name[4,23] value[42,46]
      value: Ident[42,46] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: /* "comment " */ none /* " comment " */;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: /* "comment " */ none /* " comment " */; }
```
