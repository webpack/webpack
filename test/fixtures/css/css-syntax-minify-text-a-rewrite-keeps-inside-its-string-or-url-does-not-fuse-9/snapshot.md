## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] right-square-bracket[2,3] left-curly-bracket[3,4] delim[4,5] ident[5,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[3,20]
    prelude: SimpleBlock[0,3] value="["
      value: Ident[1,2] value="x"
    rules: QualifiedRule[4,19] block[8,19]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Ident[5,8] value="div"
      declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
        value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
[x] {
  &div {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
[x]{&div{color:red}}
```

## prints {"mode":"copy"}: code

```
[x]{&div{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
div[x]{color:red}
```
