## tokenizes: tokens

```
delim[0,1] comma[1,2] left-square-bracket[2,3] ident[3,4] delim[4,5] string[5,7|6,6] right-square-bracket[7,8] colon[8,9] function[9,12|9,11] left-square-bracket[12,13] right-square-bracket[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: SimpleBlock[2,8] value="["
      value[0]: Ident[3,4] value="a"
      value[1]: Delim[4,5] value="="
      value[2]: String[5,7] value[6,6]
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Function[9,15] name="is" name[9,11]
      value: SimpleBlock[12,14] value="["
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
*,
[a=""]:is([]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
*,[a=""]:is([]){color:red}
```

## prints {"mode":"copy"}: code

```
*,[a='']:is([]){color:red}
```
