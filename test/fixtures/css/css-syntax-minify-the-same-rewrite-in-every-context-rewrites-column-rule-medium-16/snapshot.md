## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] ident[23,29] whitespace[29,30] ident[30,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,35] block[10,35]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,34] name="column-rule" name[11,22] value[23,34]
        value[0]: Ident[23,29] value="medium"
        value[1]: Whitespace[29,30] value=" "
        value[2]: Ident[30,34] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    column-rule: medium none;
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
.p{&:hover{column-rule:medium none}}
```
