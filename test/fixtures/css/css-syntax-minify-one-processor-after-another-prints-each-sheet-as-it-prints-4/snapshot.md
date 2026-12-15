## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] right-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] ident[19,20] right-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] ident[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,14] block[9,14]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,9] value="hover"
      declarations: Declaration[10,13] name="b" name[10,11] value[12,13]
        value: Ident[12,13] value="c"
  rules[1]: QualifiedRule[15,21] block[16,21]
    prelude: Ident[15,16] value="d"
    declarations: Declaration[17,20] name="e" name[17,18] value[19,20]
      value: Ident[19,20] value="f"
  rules[2]: QualifiedRule[21,33] block[28,33]
    prelude[0]: Ident[21,22] value="a"
    prelude[1]: Colon[22,23] value=":"
    prelude[2]: Ident[23,28] value="hover"
    declarations: Declaration[29,32] name="b" name[29,30] value[31,32]
      value: Ident[31,32] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  &:hover {
    b: c;
  }
}
d {
  e: f;
}
a:hover {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{&:hover{b:c}}d{e:f}a:hover{b:c}
```

## prints {"environment":{"browsers":["chrome 100"]},"mode":"minify"}: code

```
d{e:f}a:hover{b:c}
```

## prints {"mode":"copy"}: code

```
a{&:hover{b:c}}d{e:f}a:hover{b:c}
```
