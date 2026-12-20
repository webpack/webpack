## tokenizes: tokens

```
ident[0,2] delim[2,3] whitespace[3,4] ident[4,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Delim[2,3] value="~"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Ident[4,6] value="h2"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 ~ h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1~h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1~ h2{color:red}
```
