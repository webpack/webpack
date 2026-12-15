## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,29] block[10,29]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,28] name="border-block" name[11,23] value[24,28]
        value: Ident[24,28] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    border-block: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{border-block:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{border-block:none}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{border-block:none}}
```
