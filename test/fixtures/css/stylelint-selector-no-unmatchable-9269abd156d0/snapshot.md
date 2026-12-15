## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] colon[10,11] ident[11,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,16] name="slotted" name[2,9]
      value[0]: Colon[10,11] value=":"
      value[1]: Ident[11,15] value="host"
    prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
::slotted(:host) {
}

```

## prints {"mode":"copy"}: code

```
::slotted(:host) {}
```
