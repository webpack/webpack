## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] string[25,32|26,31] whitespace[32,33] string[33,38|34,37] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="grid-template-areas" name[4,23] value[25,38]
      value[0]: String[25,32] value="a a a" value[26,31]
      value[1]: Whitespace[32,33] value=" "
      value[2]: String[33,38] value="b b" value[34,37]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a a a" "b b";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a a a""b b"}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: "a a a" "b b"; }
```
