## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,28|23,27] whitespace[28,29] string[29,35|30,34] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="grid-template-areas" name[2,21] value[22,35]
      value[0]: String[22,28] value="a  a" value[23,27]
      value[1]: Whitespace[28,29] value=" "
      value[2]: String[29,35] value="b  b" value[30,34]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a  a" "b  b";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a a""b b"}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a  a" "b  b"}
```
