## tokenizes: tokens

```
colon[0,1] ident[1,8] comma[8,9] whitespace[9,10] colon[10,11] ident[11,20] comma[20,21] whitespace[21,22] colon[22,23] ident[23,36] whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[37,39]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,8] value="checked"
    prelude[2]: Comma[8,9] value=","
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Ident[11,20] value="unchecked"
    prelude[6]: Comma[20,21] value=","
    prelude[7]: Whitespace[21,22] value=" "
    prelude[8]: Colon[22,23] value=":"
    prelude[9]: Ident[23,36] value="indeterminate"
    prelude[10]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
:checked,
:unchecked,
:indeterminate {
}

```

## prints {"mode":"copy"}: code

```
:checked, :unchecked, :indeterminate {}
```
