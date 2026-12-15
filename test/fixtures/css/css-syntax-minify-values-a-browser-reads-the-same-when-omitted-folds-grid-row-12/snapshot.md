## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] delim[13,14] number[14,15]integer delim[15,16] ident[16,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="grid-area" name[2,11] value[12,20]
      value[0]: Ident[12,13] value="é"
      value[1]: Delim[13,14] value="/"
      value[2]: Number[14,15] value=1 integer value[14,15]
      value[3]: Delim[15,16] value="/"
      value[4]: Ident[16,20] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: é/1/auto;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:é/1/auto}
```

## prints {"mode":"copy"}: code

```
a{grid-area:é/1/auto}
```
