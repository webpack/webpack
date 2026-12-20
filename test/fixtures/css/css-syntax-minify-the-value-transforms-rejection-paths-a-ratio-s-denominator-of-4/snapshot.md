## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,19] whitespace[19,20] number[20,21]integer delim[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="aspect-ratio" name[2,14] value[15,23]
      value[0]: Ident[15,19] value="auto"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Number[20,21] value=3 integer value[20,21]
      value[3]: Delim[21,22] value="/"
      value[4]: Number[22,23] value=1 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: auto 3/1;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:auto 3}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:auto 3/1}
```
