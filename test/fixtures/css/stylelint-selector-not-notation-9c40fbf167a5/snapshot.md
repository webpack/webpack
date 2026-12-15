## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] right-parenthesis[5,6] colon[6,7] function[7,11|7,10] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,6] name="not" name[1,4]
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Function[7,12] name="not" name[7,10]
    prelude[4]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:not():not() {
}

```

## prints {"mode":"copy"}: code

```
:not():not() {}
```
