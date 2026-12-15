## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] left-square-bracket[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] left-parenthesis[12,13] right-parenthesis[13,14] left-square-bracket[14,15] left-curly-bracket[15,16] left-square-bracket[16,17] left-parenthesis[17,18] right-parenthesis[18,19] right-square-bracket[19,20] right-curly-bracket[20,21] right-square-bracket[21,22] right-square-bracket[22,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,24] name="unknown" name[1,8]
      value: SimpleBlock[9,23] value="["
        value[0]: SimpleBlock[10,12] value="{"
        value[1]: SimpleBlock[12,14] value="("
        value[2]: SimpleBlock[14,22] value="["
          value: SimpleBlock[15,21] value="{"
            value: SimpleBlock[16,20] value="["
              value: SimpleBlock[17,19] value="("
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
:unknown([{}()[{[()]}]]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:unknown([{}()[{[()]}]]){color:red}
```

## prints {"mode":"copy"}: code

```
:unknown([{}()[{[()]}]]){color:red}
```
