## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,7|2,6] ident[7,10] right-parenthesis[10,11] colon[11,12] colon[12,13] ident[13,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,11] name="part" name[2,6]
      value: Ident[7,10] value="foo"
    prelude[3]: Colon[11,12] value=":"
    prelude[4]: Colon[12,13] value=":"
    prelude[5]: Ident[13,19] value="before"
    prelude[6]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
::part(foo)::before {
}

```

## prints {"mode":"copy"}: code

```
::part(foo)::before {}
```
