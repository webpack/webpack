## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] right-curly-bracket[36,37] at-keyword[37,43|38,43] whitespace[43,44] ident[44,45] left-curly-bracket[45,46] delim[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,37] name="layer" name[1,6] block[8,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,23] block[11,23]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="y"
      declarations: Declaration[12,22] name="color" name[12,17] value[18,22]
        value: Ident[18,22] value="blue"
    rules[1]: QualifiedRule[23,36] block[25,36]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="z"
      declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
        value: Ident[32,35] value="red"
  rules[1]: AtRule[37,60] name="layer" name[38,43] block[45,60]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Ident[44,45] value="b"
    rules: QualifiedRule[46,59] block[48,59]
      prelude[0]: Delim[46,47] value="."
      prelude[1]: Ident[47,48] value="x"
      declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
        value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a {
  .y {
    color: blue;
  }
  .z {
    color: red;
  }
}
@layer b {
  .x {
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
@layer a{.y{color:blue}.z{color:red}}@layer b{.x{color:red}}
```
