## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] comment[25,36|27,34|25,27]/* whitespace[36,37] ident[37,41] whitespace[41,42] comment[42,55|44,53|42,44]/* semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,55] name="grid-template-areas" name[4,23] value[37,41]
      value: Ident[37,41] value="NONE"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: /*comment*/ none /* comment */;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: /*comment*/ NONE /* comment */; }
```
