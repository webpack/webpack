## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] string[25,30|26,29] whitespace[30,31] string[31,36|32,35] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="grid-template-areas" name[4,23] value[25,36]
      value[0]: String[25,30] value="a a" value[26,29]
      value[1]: Whitespace[30,31] value=" "
      value[2]: String[31,36] value="b b" value[32,35]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a a" "b b";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a a""b b"}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: "a a" "b b"; }
```
