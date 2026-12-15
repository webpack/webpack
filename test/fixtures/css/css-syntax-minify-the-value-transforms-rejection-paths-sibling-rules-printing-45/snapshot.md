## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] delim[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,12] block[5,12]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Delim[3,4] value="."
      prelude[2]: Ident[4,5] value="x"
      declarations: Declaration[6,11] name="top" name[6,9] value[10,11]
        value: Number[10,11] value=0 integer value[10,11]
    rules[1]: QualifiedRule[12,22] block[15,22]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Delim[13,14] value="."
      prelude[2]: Ident[14,15] value="y"
      declarations: Declaration[16,21] name="top" name[16,19] value[20,21]
        value: Number[20,21] value=0 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  &.x {
    top: 0;
  }
  &.y {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&.x,&.y{top:0}}
```

## prints {"mode":"copy"}: code

```
a{&.x{top:0}&.y{top:0}}
```
