## tokenizes: tokens

```
ident[0,4] colon[4,5] function[5,9|5,8] ident[9,12] right-parenthesis[12,13] colon[13,14] function[14,19|14,18] ident[19,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[25,27]
    prelude[0]: Ident[0,4] value="body"
    prelude[1]: Colon[4,5] value=":"
    prelude[2]: Function[5,13] name="not" name[5,8]
      value: Ident[9,12] value="div"
    prelude[3]: Colon[13,14] value=":"
    prelude[4]: Function[14,24] name="noot" name[14,18]
      value: Ident[19,23] value="span"
    prelude[5]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
body:not(div):noot(span) {
}

```

## prints {"mode":"copy"}: code

```
body:not(div):noot(span) {}
```
