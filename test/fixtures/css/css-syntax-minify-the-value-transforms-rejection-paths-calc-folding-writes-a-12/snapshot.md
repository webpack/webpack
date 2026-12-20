## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] number[20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="aspect-ratio" name[2,14] value[15,21]
      value[0]: Number[15,17] value=16 integer value[15,17]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value="/"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Number[20,21] value=9 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: 16 / 9;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:16/9}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:16 / 9}
```
