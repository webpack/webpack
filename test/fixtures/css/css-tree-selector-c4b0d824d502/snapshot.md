## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] left-square-bracket[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] left-parenthesis[12,13] right-parenthesis[13,14] left-square-bracket[14,15] left-curly-bracket[15,16] left-square-bracket[16,17] right-parenthesis[17,18] right-square-bracket[18,19] right-curly-bracket[19,20] right-square-bracket[20,21] right-square-bracket[21,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="unknown" name[1,8]
      value: SimpleBlock[9,22] value="["
        value[0]: SimpleBlock[10,12] value="{"
        value[1]: SimpleBlock[12,14] value="("
        value[2]: SimpleBlock[14,21] value="["
          value: SimpleBlock[15,20] value="{"
            value: SimpleBlock[16,19] value="["
              value: RightParenthesis[17,18] value=")"
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
:unknown([{}()[{[)]}]]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:unknown([{}()[{[)]}]]){color:red}
```

## prints {"mode":"copy"}: code

```
:unknown([{}()[{[)]}]]){color:red}
```
