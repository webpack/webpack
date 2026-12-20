## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] delim[10,11] ident[11,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="slotted" name[2,9]
      value[0]: Delim[10,11] value="."
      value[1]: Ident[11,14] value="foo"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(.foo) {
}

```

## prints {"mode":"copy"}: code

```
::slotted(.foo) {}
```
