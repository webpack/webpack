## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,13] whitespace[13,14] ident[14,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="margin" name[2,8] value[9,18]
      value[0]: Ident[9,13] value="auto"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,18] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: auto auto;
}

```

## prints {"mode":"minify"}: code

```
a{margin:auto}
```

## prints {"mode":"copy"}: code

```
a{margin:auto auto}
```
