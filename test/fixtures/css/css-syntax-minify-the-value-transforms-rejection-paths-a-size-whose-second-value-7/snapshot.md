## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,23] whitespace[23,24] ident[24,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background-size" name[2,17] value[18,28]
      value[0]: Ident[18,23] value="cover"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,28] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  background-size: cover auto;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:cover auto}
```

## prints {"mode":"copy"}: code

```
a{background-size:cover auto}
```
