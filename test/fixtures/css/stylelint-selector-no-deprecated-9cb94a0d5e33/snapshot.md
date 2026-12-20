## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] right-parenthesis[4,5] comma[5,6] whitespace[6,7] colon[7,8] function[8,16|8,15] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,5] name="is" name[1,3]
    prelude[2]: Comma[5,6] value=","
    prelude[3]: Whitespace[6,7] value=" "
    prelude[4]: Colon[7,8] value=":"
    prelude[5]: Function[8,17] name="matches" name[8,15]
    prelude[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(),
:matches() {
}

```

## prints {"mode":"copy"}: code

```
:is(), :matches() {}
```
