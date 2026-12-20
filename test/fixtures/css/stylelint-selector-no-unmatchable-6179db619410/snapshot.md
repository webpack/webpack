## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] ident[10,11] right-parenthesis[11,12] colon[12,13] ident[13,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="slotted" name[2,9]
      value: Ident[10,11] value="a"
    prelude[3]: Colon[12,13] value=":"
    prelude[4]: Ident[13,18] value="hover"
    prelude[5]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(a):hover {
}

```

## prints {"mode":"copy"}: code

```
::slotted(a):hover {}
```
