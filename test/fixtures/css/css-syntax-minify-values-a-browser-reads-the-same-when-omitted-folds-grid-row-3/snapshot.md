## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,15] delim[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="grid-area" name[2,11] value[12,17]
      value[0]: Ident[12,15] value="--x"
      value[1]: Delim[15,16] value="/"
      value[2]: Number[16,17] value=1 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: --x/1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:--x/1}
```

## prints {"mode":"copy"}: code

```
a{grid-area:--x/1}
```
