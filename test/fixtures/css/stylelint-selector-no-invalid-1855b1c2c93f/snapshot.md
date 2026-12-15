## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] delim[10,11] whitespace[11,12] ident[12,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="slotted" name[2,9]
      value[0]: Delim[10,11] value=">"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,13] value="a"
    prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(> a) {
}

```

## prints {"mode":"copy"}: code

```
::slotted(> a) {}
```
