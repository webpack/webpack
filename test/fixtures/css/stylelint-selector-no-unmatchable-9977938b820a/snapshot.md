## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,13] comma[13,14] whitespace[14,15] ident[15,16] colon[16,17] ident[17,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[25,27]
    prelude[0]: Ident[0,5] value="label"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,13] value="enabled"
    prelude[3]: Comma[13,14] value=","
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: Ident[15,16] value="p"
    prelude[6]: Colon[16,17] value=":"
    prelude[7]: Ident[17,24] value="checked"
    prelude[8]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
label:enabled,
p:checked {
}

```

## prints {"mode":"copy"}: code

```
label:enabled, p:checked {}
```
