## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer semicolon[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] delim[26,27] ident[27,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,41] right-curly-bracket[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,50] colon[50,51] dimension[51,54|51,52|52,54]integer semicolon[54,55] delim[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="width" name[2,7] value[8,11]
      value: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
    rules: QualifiedRule[12,25] block[14,25]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="x"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: QualifiedRule[26,42] block[30,42]
    prelude[0]: Delim[26,27] value="."
    prelude[1]: Ident[27,30] value="mid"
    declarations: Declaration[31,41] name="color" name[31,36] value[37,41]
      value: Ident[37,41] value="teal"
  rules[2]: QualifiedRule[42,69] block[43,69]
    prelude: Ident[42,43] value="a"
    declarations: Declaration[44,54] name="height" name[44,50] value[51,54]
      value: Dimension[51,54] name="px" value=2 integer name[52,54] value[51,52]
    rules: QualifiedRule[55,68] block[57,68]
      prelude[0]: Delim[55,56] value="."
      prelude[1]: Ident[56,57] value="x"
      declarations: Declaration[58,67] name="color" name[58,63] value[64,67]
        value: Ident[64,67] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1px;
  .x {
    color: red;
  }
}
.mid {
  color: teal;
}
a {
  height: 2px;
  .x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{width:1px}.mid{color:teal}a{height:2px;.x{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{width:1px}.mid{color:teal}a{height:2px}a .x{color:red}
```

## prints {"mode":"copy"}: code

```
a{width:1px;.x{color:red}}.mid{color:teal}a{height:2px;.x{color:red}}
```
