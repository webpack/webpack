## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] ident[10,11] whitespace[11,12] delim[12,13] ident[13,16] right-parenthesis[16,17] whitespace[17,18] delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,17] name="slotted" name[2,9]
      value[0]: Ident[10,11] value="a"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Delim[12,13] value="."
      value[3]: Ident[13,16] value="foo"
    prelude[3]: Whitespace[17,18] value=" "
    prelude[4]: Delim[18,19] value="."
    prelude[5]: Ident[19,22] value="foo"
    prelude[6]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(a .foo) .foo {
}

```

## prints {"mode":"copy"}: code

```
::slotted(a .foo) .foo {}
```
