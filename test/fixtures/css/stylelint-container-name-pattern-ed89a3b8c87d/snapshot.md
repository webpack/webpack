## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="container-name" name[4,18] value[20,26]
      value: Ident[20,26] value="REVERT"
```

## prints {"mode":"beautify"}: code

```
a {
  container-name: revert;
}

```

## prints {"mode":"minify"}: code

```
a{container-name:REVERT}
```

## prints {"mode":"copy"}: code

```
a { container-name: REVERT; }
```
