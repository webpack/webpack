## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] function[10,14|10,13] ident[14,20] right-parenthesis[20,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,22] name="slotted" name[2,9]
      value: Function[10,21] name="var" name[10,13]
        value: Ident[14,20] value="--test"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
::slotted(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::slotted(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
::slotted(var(--test)){color:red}
```
