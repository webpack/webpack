## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] comment[5,14|7,12|5,7]/* delim[14,15] comment[15,24|17,22|15,17]/* ident[24,28] right-square-bracket[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[29,40]
    prelude: SimpleBlock[0,29] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[14,15] value="="
      value[2]: Ident[24,28] value="test"
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
[href/* wow */=/* wow */test] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=test]{color:red}
```

## prints {"mode":"copy"}: code

```
[href/* wow */=/* wow */test]{color:red}
```
