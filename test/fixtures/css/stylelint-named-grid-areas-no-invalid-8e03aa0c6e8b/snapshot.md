## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] comment[25,43|27,41|25,27]/* whitespace[43,44] ident[44,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="grid-template-areas" name[4,23] value[44,48]
      value: Ident[44,48] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: /* comment "" " */ none;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: /* comment "" " */ none; }
```
