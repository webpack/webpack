## tokenizes: tokens

```
at-keyword[0,10|1,10] left-parenthesis[10,11] left-parenthesis[11,12] left-parenthesis[12,13] right-parenthesis[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] right-parenthesis[16,17] function[17,19|17,18] left-parenthesis[19,20] right-parenthesis[20,21] right-parenthesis[21,22] right-parenthesis[22,23] left-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="container" name[1,10] block[23,24]
    prelude: SimpleBlock[10,23] value="("
      value[0]: SimpleBlock[11,17] value="("
        value[0]: SimpleBlock[12,14] value="("
        value[1]: SimpleBlock[14,16] value="{"
      value[1]: Function[17,22] name="B" name[17,18]
        value: SimpleBlock[19,21] value="("
```

## prints {"mode":"beautify"}: code

```
@container (((){})B(())) {
}

```

## prints {"mode":"copy"}: code

```
@container(((){})B(())){
```
