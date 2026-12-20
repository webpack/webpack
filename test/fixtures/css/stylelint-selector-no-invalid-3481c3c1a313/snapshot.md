## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] colon[6,7] ident[7,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Colon[6,7] value=":"
      value[2]: Ident[7,13] value="before"
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(::before) {
}

```

## prints {"mode":"copy"}: code

```
:not(::before) {}
```
