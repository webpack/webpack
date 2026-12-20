## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,16]integer delim[16,17] number[17,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="aspect-ratio" name[2,14] value[15,18]
      value[0]: Number[15,16] value=2 integer value[15,16]
      value[1]: Delim[16,17] value="/"
      value[2]: Number[17,18] value=1 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: 2/1;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:2}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:2/1}
```
