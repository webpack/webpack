## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,21|17,19|19,21]number semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="line-height" name[4,15] value[17,21]
      value: Dimension[17,21] name="px" value=0.1 name[19,21] value[17,19]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 0.1px;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:.1px}
```

## prints {"mode":"copy"}: code

```
a { line-height: .1px; }
```
