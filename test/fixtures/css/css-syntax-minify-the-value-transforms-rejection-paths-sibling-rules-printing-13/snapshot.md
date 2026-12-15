## tokenizes: tokens

```
delim[0,1] ident[1,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,16] block[9,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="sm:flex"
    declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
  rules[1]: QualifiedRule[16,25] block[18,25]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,18] value="b"
    declarations: Declaration[19,24] name="top" name[19,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
.sm\:flex {
  top: 0;
}
.b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.b,.sm\:flex{top:0}
```

## prints {"mode":"copy"}: code

```
.sm\:flex{top:0}.b{top:0}
```
