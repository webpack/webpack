## tokenizes: tokens

```
left-square-bracket[0,1] comment[1,10|3,8|1,3]/* ident[10,14] delim[14,15] ident[15,19] comment[19,28|21,26|19,21]/* right-square-bracket[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[29,40]
    prelude: SimpleBlock[0,29] value="["
      value[0]: Ident[10,14] value="href"
      value[1]: Delim[14,15] value="="
      value[2]: Ident[15,19] value="test"
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
[/* wow */href=test/* wow */] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=test]{color:red}
```

## prints {"mode":"copy"}: code

```
[/* wow */href=test/* wow */]{color:red}
```
