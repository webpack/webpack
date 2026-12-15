## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer right-curly-bracket[11,12] delim[12,13] ident[13,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,27] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] ident[41,42] whitespace[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="width" name[2,7] value[8,11]
      value: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
  rules[1]: QualifiedRule[12,28] block[16,28]
    prelude[0]: Delim[12,13] value="."
    prelude[1]: Ident[13,16] value="mid"
    declarations: Declaration[17,27] name="color" name[17,22] value[23,27]
      value: Ident[23,27] value="teal"
  rules[2]: QualifiedRule[28,41] block[29,41]
    prelude: Ident[28,29] value="a"
    declarations: Declaration[30,40] name="height" name[30,36] value[37,40]
      value: Dimension[37,40] name="px" value=2 integer name[38,40] value[37,38]
  rules[3]: QualifiedRule[41,56] block[45,56]
    prelude[0]: Ident[41,42] value="a"
    prelude[1]: Whitespace[42,43] value=" "
    prelude[2]: Delim[43,44] value="."
    prelude[3]: Ident[44,45] value="x"
    declarations: Declaration[46,55] name="color" name[46,51] value[52,55]
      value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1px;
}
.mid {
  color: teal;
}
a {
  height: 2px;
}
a .x {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{width:1px}.mid{color:teal}a{height:2px}a .x{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{width:1px}.mid{color:teal}a{height:2px}a .x{color:red}
```

## prints {"mode":"copy"}: code

```
a{width:1px}.mid{color:teal}a{height:2px}a .x{color:red}
```
