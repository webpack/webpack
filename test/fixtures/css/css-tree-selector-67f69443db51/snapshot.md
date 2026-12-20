## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,11] name="slotted" name[2,9]
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
::slotted() {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::slotted(){color:red}
```

## prints {"mode":"copy"}: code

```
::slotted(){color:red}
```
