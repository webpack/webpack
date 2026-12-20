## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,12] colon[12,13] function[13,16|13,15] delim[16,17] ident[17,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="-ms-expand"
    prelude[3]: Colon[12,13] value=":"
    prelude[4]: Function[13,19] name="is" name[13,15]
      value[0]: Delim[16,17] value="."
      value[1]: Ident[17,18] value="b"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
::-ms-expand:is(.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::-ms-expand:is(.b){color:red}
```

## prints {"mode":"copy"}: code

```
::-ms-expand:is(.b){color:red}
```
