## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,25] colon[25,26] string[26,29|27,28] dimension[29,32|29,30|30,32]integer delim[32,33] dimension[33,36|33,34|34,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,36] name="grid-template" name[12,25] value[26,36]
      value[0]: String[26,29] value="a" value[27,28]
      value[1]: Dimension[29,32] name="fr" value=1 integer name[30,32] value[29,30]
      value[2]: Delim[32,33] value="/"
      value[3]: Dimension[33,36] name="fr" value=1 integer name[34,36] value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  grid-template: "a" 1fr/1fr;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;grid-template:"a"1fr/1fr}
```

## prints {"mode":"copy"}: code

```
a{color:red;grid-template:"a"1fr/1fr}
```
