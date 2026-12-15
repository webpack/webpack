## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] number[19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="aspect-ratio" name[2,14] value[15,20]
      value[0]: Number[15,16] value=2 integer value[15,16]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Delim[17,18] value="/"
      value[3]: Whitespace[18,19] value=" "
      value[4]: Number[19,20] value=1 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: 2 / 1;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:2}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:2 / 1}
```
