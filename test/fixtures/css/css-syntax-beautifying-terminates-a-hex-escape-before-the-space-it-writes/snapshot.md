## tokenizes: tokens

```
delim[0,1] ident[1,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] ident[22,26] delim[26,27] ident[27,36] semicolon[36,37] ident[37,40] colon[40,41] ident[41,45] delim[45,46] ident[46,55] right-curly-bracket[55,56] at-keyword[56,62|57,62] whitespace[62,63] ident[63,67] left-curly-bracket[67,68] delim[68,69] ident[69,72] left-curly-bracket[72,73] ident[73,74] colon[74,75] ident[75,76] right-curly-bracket[76,77] right-curly-bracket[77,78] whitespace[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules[0]: QualifiedRule[0,18] block[7,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="😀"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
  rules[1]: QualifiedRule[18,56] block[19,56]
    prelude: Ident[18,19] value="a"
    declarations[0]: Declaration[20,36] name="b" important name[20,21] value[22,26]
      value: Ident[22,26] value="c1"
    declarations[1]: Declaration[37,55] name="--x" important name[37,40] value[41,45]
      value: Ident[41,45] value="c1"
  rules[2]: AtRule[56,78] name="media" name[57,62] block[67,78]
    prelude[0]: Whitespace[62,63] value=" "
    prelude[1]: Ident[63,67] value="x1"
    rules: QualifiedRule[68,77] block[72,77]
      prelude[0]: Delim[68,69] value="."
      prelude[1]: Ident[69,72] value="1"
      declarations: Declaration[73,76] name="b" name[73,74] value[75,76]
        value: Ident[75,76] value="c"
```

## prints {"mode":"beautify"}: code

```
.\1F600  {
  color: red;
}
a {
  b: c\31  !important;
  --x: c\31  !important;
}
@media x\31  {
  .\31  {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
.\1F600{color:red}a{b:c1!important;--x:c\31!important}@media x1{.\31{b:c}}
```

## prints {"mode":"copy"}: code

```
.\1F600{color:red}a{b:c\31!important;--x:c\31!important}@media x\31{.\31{b:c}}

```
