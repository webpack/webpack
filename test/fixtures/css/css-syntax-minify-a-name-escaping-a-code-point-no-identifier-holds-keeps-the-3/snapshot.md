## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="-" name[2,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
```

## prints {"mode":"beautify"}: code

```
a {
  \-: 1;
}

```

## prints {"mode":"minify"}: code

```
a{\-:1}
```

## prints {"mode":"copy"}: code

```
a{\-:1}
```
