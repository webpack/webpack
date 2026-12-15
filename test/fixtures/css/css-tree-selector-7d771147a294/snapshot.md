## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] ident[10,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="slotted" name[2,9]
      value: Ident[10,14] value="test"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
::slotted(test) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::slotted(test){color:red}
```

## prints {"mode":"copy"}: code

```
::slotted(test){color:red}
```
