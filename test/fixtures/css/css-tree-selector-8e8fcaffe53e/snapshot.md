## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,6|4,5] right-square-bracket[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude: SimpleBlock[0,7] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,6] value="b" value[4,5]
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
[a="b"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[a="b"]{color:red}
```
