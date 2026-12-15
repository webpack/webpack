## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] whitespace[3,4] delim[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] delim[13,14] whitespace[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,13] block[6,13]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Whitespace[3,4] value=" "
      prelude[2]: Delim[4,5] value="."
      prelude[3]: Ident[5,6] value="x"
      declarations: Declaration[7,12] name="top" name[7,10] value[11,12]
        value: Number[11,12] value=0 integer value[11,12]
    rules[1]: QualifiedRule[13,24] block[17,24]
      prelude[0]: Delim[13,14] value="&"
      prelude[1]: Whitespace[14,15] value=" "
      prelude[2]: Delim[15,16] value="."
      prelude[3]: Ident[16,17] value="y"
      declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
        value: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  & .x {
    top: 0;
  }
  & .y {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{& .x,& .y{top:0}}
```

## prints {"mode":"copy"}: code

```
a{& .x{top:0}& .y{top:0}}
```
