## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,16]integer delim[16,17] number[17,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="aspect-ratio" name[2,14] value[15,19]
      value[0]: Number[15,16] value=2 integer value[15,16]
      value[1]: Delim[16,17] value="/"
      value[2]: Number[17,19] value=10 integer value[17,19]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: 2/10;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:2/10}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:2/10}
```
