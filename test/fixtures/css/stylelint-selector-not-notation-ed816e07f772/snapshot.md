## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] function[6,10|6,9] right-parenthesis[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Function[6,11] name="not" name[6,9]
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(:not()) {
}

```

## prints {"mode":"copy"}: code

```
:not(:not()) {}
```
