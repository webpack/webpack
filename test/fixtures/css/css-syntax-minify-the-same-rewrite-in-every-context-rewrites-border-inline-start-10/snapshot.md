## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,30] colon[30,31] ident[31,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,36] block[10,36]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,35] name="border-inline-start" name[11,30] value[31,35]
        value: Ident[31,35] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    border-inline-start: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{border-inline-start:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{border-inline-start:none}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{border-inline-start:none}}
```
