## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] comment[25,39|27,37|25,27]/* whitespace[39,40] ident[40,44] whitespace[44,45] comment[45,59|47,57|45,47]/* semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,59] name="grid-template-areas" name[4,23] value[40,44]
      value: Ident[40,44] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: /* comment  */ none /*  comment */;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: /* comment  */ none /*  comment */; }
```
