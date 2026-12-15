## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] colon[10,11] colon[11,12] ident[12,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="slotted" name[2,9]
      value[0]: Colon[10,11] value=":"
      value[1]: Colon[11,12] value=":"
      value[2]: Ident[12,18] value="before"
    prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(::before) {
}

```

## prints {"mode":"copy"}: code

```
::slotted(::before) {}
```
