## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] colon[4,5] colon[5,6] ident[6,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="is" name[1,3]
      value[0]: Colon[4,5] value=":"
      value[1]: Colon[5,6] value=":"
      value[2]: Ident[6,12] value="before"
    prelude[2]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(::before) {
}

```

## prints {"mode":"copy"}: code

```
:is(::before) {}
```
