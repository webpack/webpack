## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,23] block[10,23]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,22] name="border" name[11,17] value[18,22]
        value: Ident[18,22] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    border: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{border:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{border:none}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{border:none}}
```
