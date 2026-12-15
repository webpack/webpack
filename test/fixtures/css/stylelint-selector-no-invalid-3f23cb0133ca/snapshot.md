## tokenizes: tokens

```
colon[0,1] function[1,14|1,13] colon[14,15] colon[15,16] ident[16,22] right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="host-context" name[1,13]
      value[0]: Colon[14,15] value=":"
      value[1]: Colon[15,16] value=":"
      value[2]: Ident[16,22] value="before"
    prelude[2]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
:host-context(::before) {
}

```

## prints {"mode":"copy"}: code

```
:host-context(::before) {}
```
