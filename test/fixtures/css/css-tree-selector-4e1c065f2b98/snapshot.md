## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] ident[3,4] right-square-bracket[4,5] left-square-bracket[5,6] ident[6,7] delim[7,8] string[8,11|9,10] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: SimpleBlock[0,5] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: Ident[3,4] value="b"
    prelude[1]: SimpleBlock[5,12] value="["
      value[0]: Ident[6,7] value="c"
      value[1]: Delim[7,8] value="="
      value[2]: String[8,11] value="d" value[9,10]
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[a="b"][c="d"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a=b][c=d]{color:red}
```

## prints {"mode":"copy"}: code

```
[a=b][c="d"]{color:red}
```
