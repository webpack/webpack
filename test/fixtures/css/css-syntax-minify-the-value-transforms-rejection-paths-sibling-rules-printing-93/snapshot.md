## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,13] right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="all" name[2,5] value[6,13]
      value: Ident[6,13] value="initial"
  rules[1]: QualifiedRule[14,26] block[15,26]
    prelude: Ident[14,15] value="a"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  all: initial;
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{all:initial}a{color:red}
```

## prints {"mode":"copy"}: code

```
a{all:initial}a{color:red}
```
