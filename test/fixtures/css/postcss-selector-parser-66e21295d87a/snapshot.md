## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] right-square-bracket[7,8] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: SimpleBlock[0,8] value="["
      value: Ident[1,7] value="global"
    prelude[1]: RightSquareBracket[8,9] value="]"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
[global]] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[global]]{color:red}
```

## prints {"mode":"copy"}: code

```
[global]]{color:red}
```
