## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,18] colon[18,19] ident[19,23] right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,24] block[10,24]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,23] name="outline" name[11,18] value[19,23]
        value: Ident[19,23] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    outline: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{outline:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{outline:none}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{outline:none}}
```
