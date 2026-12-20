## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] ident[10,11] right-parenthesis[11,12] colon[12,13] ident[13,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[25,27]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="slotted" name[2,9]
      value: Ident[10,11] value="a"
    prelude[3]: Colon[12,13] value=":"
    prelude[4]: Ident[13,24] value="first-child"
    prelude[5]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(a):first-child {
}

```

## prints {"mode":"copy"}: code

```
::slotted(a):first-child {}
```
