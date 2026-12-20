## tokenizes: tokens

```
left-square-bracket[0,1] string[1,8|2,7] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude: SimpleBlock[0,9] value="["
      value: String[1,8] value="hello" value[2,7]
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
["hello"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
["hello"]{color:red}
```

## prints {"mode":"copy"}: code

```
["hello"]{color:red}
```
