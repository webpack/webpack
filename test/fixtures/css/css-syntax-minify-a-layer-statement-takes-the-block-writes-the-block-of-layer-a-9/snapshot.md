## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] semicolon[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] right-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,54] right-curly-bracket[54,55] right-curly-bracket[55,56] at-keyword[56,62|57,62] whitespace[62,63] ident[63,64] left-curly-bracket[64,65] delim[65,66] ident[66,67] left-curly-bracket[67,68] ident[68,73] colon[73,74] ident[74,77] right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules[0]: AtRule[0,8] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: AtRule[9,32] name="layer" name[10,15] block[17,32]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,17] value="b"
    rules: QualifiedRule[18,31] block[20,31]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="x"
      declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
        value: Ident[27,30] value="red"
  rules[2]: AtRule[32,56] name="layer" name[33,38] block[40,56]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,40] value="a"
    rules: QualifiedRule[41,55] block[43,55]
      prelude[0]: Delim[41,42] value="."
      prelude[1]: Ident[42,43] value="y"
      declarations: Declaration[44,54] name="color" name[44,49] value[50,54]
        value: Ident[50,54] value="blue"
  rules[3]: AtRule[56,79] name="layer" name[57,62] block[64,79]
    prelude[0]: Whitespace[62,63] value=" "
    prelude[1]: Ident[63,64] value="a"
    rules: QualifiedRule[65,78] block[67,78]
      prelude[0]: Delim[65,66] value="."
      prelude[1]: Ident[66,67] value="z"
      declarations: Declaration[68,77] name="color" name[68,73] value[74,77]
        value: Ident[74,77] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a;
@layer b {
  .x {
    color: red;
  }
}
@layer a {
  .y {
    color: blue;
  }
}
@layer a {
  .z {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{.y{color:blue}.z{color:red}}@layer b{.x{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer a;@layer b{.x{color:red}}@layer a{.y{color:blue}}@layer a{.z{color:red}}
```
