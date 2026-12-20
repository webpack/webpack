## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,22|17,19|19,22]number semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="line-height" name[4,15] value[17,22]
      value: Dimension[17,22] name="rem" value=0.1 name[19,22] value[17,19]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 0.1rem;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:.1rem}
```

## prints {"mode":"copy"}: code

```
a { line-height: .1rem; }
```
