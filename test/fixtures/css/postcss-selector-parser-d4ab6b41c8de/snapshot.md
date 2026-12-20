## tokenizes: tokens

```
ident[0,2] whitespace[2,3] ident[3,5] whitespace[5,6] ident[6,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Ident[3,5] value="h2"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,8] value="h3"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 h2 h3 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1 h2 h3{color:red}
```

## prints {"mode":"copy"}: code

```
h1 h2 h3{color:red}
```
