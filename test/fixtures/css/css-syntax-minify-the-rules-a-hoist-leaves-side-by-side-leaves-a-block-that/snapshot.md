## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] ident[17,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
    declarations[1]: Declaration[17,23] name="left" name[17,21] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
    rules: QualifiedRule[8,17] block[10,17]
      prelude[0]: Delim[8,9] value="."
      prelude[1]: Ident[9,10] value="x"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  .x {
    top: 0;
  }
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0;.x{top:0}left:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{top:0;.x{top:0}left:0}
```

## prints {"mode":"copy"}: code

```
a{top:0;.x{top:0}left:0}
```
