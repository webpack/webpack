## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,12] left-curly-bracket[12,13] ident[13,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,22] block[7,22]
    prelude: Ident[6,7] value="a"
    rules: QualifiedRule[8,22] block[12,22]
      prelude: Ident[8,12] value="mara"
      rules: QualifiedRule[13,22] block[17,22]
        prelude: Ident[13,17] value="mara"
        declarations: Declaration[18,21] name="b" name[18,19] value[20,21]
          value: Ident[20,21] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  mara {
    mara {
      b: c;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b:c;mara{mara{b:c}}}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{mara{mara{b:c}
```
