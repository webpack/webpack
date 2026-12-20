## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] string[25,32|26,31] whitespace[32,33] string[33,40|34,39] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="GRID-TEMPLATE-AREAS" name[4,23] value[25,40]
      value[0]: String[25,32] value="a a a" value[26,31]
      value[1]: Whitespace[32,33] value=" "
      value[2]: String[33,40] value="b b b" value[34,39]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a a a" "b b b";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a a a""b b b"}
```

## prints {"mode":"copy"}: code

```
a { GRID-TEMPLATE-AREAS: "a a a" "b b b"; }
```
