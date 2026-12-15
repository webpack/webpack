## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] delim[13,14] ident[14,19] left-curly-bracket[19,20] ident[20,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: QualifiedRule[0,13] block[5,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="held"
    declarations: Declaration[6,12] name="left" name[6,10] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
  rules[1]: QualifiedRule[13,27] block[19,27]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,19] value="threw"
    declarations: Declaration[20,26] name="left" name[20,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
.held {
  left: 0;
}
.threw {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
.held,.threw{left:0}
```

## prints {"mode":"copy"}: code

```
.held{left:0}.threw{left:0}
```
