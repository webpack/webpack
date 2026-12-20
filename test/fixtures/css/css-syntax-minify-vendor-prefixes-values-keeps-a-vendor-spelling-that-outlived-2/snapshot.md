## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,27] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,40] colon[40,41] ident[41,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="text-align" name[2,12] value[13,27]
      value: Ident[13,27] value="-webkit-center"
  rules[1]: QualifiedRule[28,48] block[29,48]
    prelude: Ident[28,29] value="b"
    declarations: Declaration[30,47] name="text-align" name[30,40] value[41,47]
      value: Ident[41,47] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  text-align: -webkit-center;
}
b {
  text-align: center;
}

```

## prints {"mode":"minify"}: code

```
a{text-align:-webkit-center}b{text-align:center}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{text-align:-webkit-center}b{text-align:center}
```

## prints {"mode":"copy"}: code

```
a{text-align:-webkit-center}b{text-align:center}
```
