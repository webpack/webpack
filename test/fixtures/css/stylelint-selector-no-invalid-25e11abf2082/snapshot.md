## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] ident[10,11] right-parenthesis[11,12] whitespace[12,13] delim[13,14] ident[14,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="slotted" name[2,9]
      value: Ident[10,11] value="a"
    prelude[3]: Whitespace[12,13] value=" "
    prelude[4]: Delim[13,14] value="."
    prelude[5]: Ident[14,17] value="foo"
    prelude[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(a) .foo {
}

```

## prints {"mode":"copy"}: code

```
::slotted(a) .foo {}
```
