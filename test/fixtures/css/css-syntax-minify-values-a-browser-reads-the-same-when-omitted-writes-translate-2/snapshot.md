## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="translate" name[2,11] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 0;
}

```

## prints {"mode":"minify"}: code

```
a{translate:0}
```

## prints {"mode":"copy"}: code

```
a{translate:0}
```
