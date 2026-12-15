## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,15] delim[15,16] number[16,17]integer delim[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="grid-area" name[2,11] value[12,22]
      value[0]: Ident[12,15] value="--x"
      value[1]: Delim[15,16] value="/"
      value[2]: Number[16,17] value=1 integer value[16,17]
      value[3]: Delim[17,18] value="/"
      value[4]: Ident[18,22] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: --x/1/auto;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:--x/1/auto}
```

## prints {"mode":"copy"}: code

```
a{grid-area:--x/1/auto}
```
