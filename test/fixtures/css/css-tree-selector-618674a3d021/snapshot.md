## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] ident[10,13] comma[13,14] ident[14,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,18] name="slotted" name[2,9]
      value[0]: Ident[10,13] value="foo"
      value[1]: Comma[13,14] value=","
      value[2]: Ident[14,17] value="bar"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
::slotted(foo, bar) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::slotted(foo,bar){color:red}
```

## prints {"mode":"copy"}: code

```
::slotted(foo,bar){color:red}
```
