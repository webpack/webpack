## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] whitespace[6,7] left-square-bracket[7,8] ident[8,17] right-square-bracket[17,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="is" name[1,3]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: SimpleBlock[7,18] value="["
        value: Ident[8,17] value="attribute"
    prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(a, [attribute]) {
}

```

## prints {"mode":"copy"}: code

```
:is(a, [attribute]) {}
```
