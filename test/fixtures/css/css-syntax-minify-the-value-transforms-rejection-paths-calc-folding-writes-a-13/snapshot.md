## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,19] whitespace[19,20] number[20,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="aspect-ratio" name[2,14] value[15,26]
      value[0]: Ident[15,19] value="auto"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Number[20,22] value=16 integer value[20,22]
      value[3]: Whitespace[22,23] value=" "
      value[4]: Delim[23,24] value="/"
      value[5]: Whitespace[24,25] value=" "
      value[6]: Number[25,26] value=9 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: auto 16 / 9;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:auto 16/9}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:auto 16 / 9}
```
