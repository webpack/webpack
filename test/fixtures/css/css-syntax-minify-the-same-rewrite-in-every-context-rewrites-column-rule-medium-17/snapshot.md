## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] ident[23,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,28] block[10,28]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,27] name="column-rule" name[11,22] value[23,27]
        value: Ident[23,27] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    column-rule: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{column-rule:none}}
```
