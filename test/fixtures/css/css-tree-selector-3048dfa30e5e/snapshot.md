## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] left-square-bracket[6,7] ident[7,10] right-square-bracket[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="x"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="not" name[2,5]
      value: SimpleBlock[6,11] value="["
        value: Ident[7,10] value="ABC"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
x:not([ABC]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
x:not([ABC]){color:red}
```

## prints {"mode":"copy"}: code

```
x:not([ABC]){color:red}
```
