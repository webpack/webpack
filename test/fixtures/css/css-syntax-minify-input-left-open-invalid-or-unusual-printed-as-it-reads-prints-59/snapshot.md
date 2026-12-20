## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,30] semicolon[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,54] colon[54,55] dimension[55,58|55,56|56,58]integer semicolon[58,59] ident[59,69] semicolon[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[1,70]
    prelude: Ident[0,1] value="A"
    declarations: Declaration[2,19] name="border-radius" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
    rules: QualifiedRule[31,70] block[32,70]
      prelude: Ident[31,32] value="A"
      declarations: Declaration[33,58] name="-webkit-border-radius" name[33,54] value[55,58]
        value: Dimension[55,58] name="px" value=1 integer name[56,58] value[55,56]
```

## parses: errors

```
warning[30,31]:missing-qualified-rule-block warning[69,70]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
A {
  border-radius: 1px;
  BORDER-RAD;
  A {
    -webkit-border-radius: 1px;
    BORDER-RAD;
  }
}

```

## prints {"mode":"minify"}: code

```
A{border-radius:1px;BORDER-RAD;A{-webkit-border-radius:1px;BORDER-RAD}}
```

## prints {"environment":{"browsers":["ie 9"]},"mode":"minify"}: code

```
A{border-radius:1px;BORDER-RAD;A{-webkit-border-radius:1px;BORDER-RAD}}
```

## prints {"mode":"copy"}: code

```
A{border-radius:1px;BORDER-RAD;A{-webkit-border-radius:1px;BORDER-RAD;
```
