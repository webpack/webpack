## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] semicolon[27,28] ident[28,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="text-decoration" name[2,17] value[18,27]
      value: Ident[18,27] value="underline"
    declarations[1]: Declaration[28,53] name="text-decoration-color" name[28,49] value[50,53]
      value: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline;
  text-decoration-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline red}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline;text-decoration-color:red}
```
