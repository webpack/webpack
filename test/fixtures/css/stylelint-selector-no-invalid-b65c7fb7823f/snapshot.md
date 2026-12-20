## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] colon[4,5] function[5,9|5,8] colon[9,10] colon[10,11] ident[11,17] right-parenthesis[17,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="is" name[1,3]
      value[0]: Colon[4,5] value=":"
      value[1]: Function[5,18] name="not" name[5,8]
        value[0]: Colon[9,10] value=":"
        value[1]: Colon[10,11] value=":"
        value[2]: Ident[11,17] value="before"
    prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(:not(::before)) {
}

```

## prints {"mode":"copy"}: code

```
:is(:not(::before)) {}
```
