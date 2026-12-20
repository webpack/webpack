## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] right-parenthesis[5,6] colon[6,7] colon[7,8] ident[8,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,6] name="not" name[1,4]
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Ident[8,13] value="after"
    prelude[5]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
:not()::after {
}

```

## prints {"mode":"copy"}: code

```
:not()::after {}
```
