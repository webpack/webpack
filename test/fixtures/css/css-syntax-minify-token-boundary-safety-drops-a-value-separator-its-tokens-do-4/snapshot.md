## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,27|23,26] whitespace[27,28] string[28,33|29,32] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="grid-template-areas" name[2,21] value[22,33]
      value[0]: String[22,27] value="a b" value[23,26]
      value[1]: Whitespace[27,28] value=" "
      value[2]: String[28,33] value="c d" value[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a b" "c d";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a b""c d"}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a b" "c d"}
```
