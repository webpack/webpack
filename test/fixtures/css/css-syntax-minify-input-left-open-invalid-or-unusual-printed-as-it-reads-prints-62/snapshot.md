## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer whitespace[12,13] delim[13,14] ident[14,21] semicolon[21,22] ident[22,34] colon[34,35] number[35,36]integer whitespace[36,37] delim[37,38] ident[38,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="grid-row" name[2,10] value[11,21]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="!"
      value[3]: Ident[14,21] value="imptant"
    declarations[1]: Declaration[22,40] name="grid-row-end" name[22,34] value[35,40]
      value[0]: Number[35,36] value=3 integer value[35,36]
      value[1]: Whitespace[36,37] value=" "
      value[2]: Delim[37,38] value="!"
      value[3]: Ident[38,40] value="im"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1 !imptant;
  grid-row-end: 3 !im;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1!imptant;grid-row-end:3!im}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1 !imptant;grid-row-end:3 !im
```
