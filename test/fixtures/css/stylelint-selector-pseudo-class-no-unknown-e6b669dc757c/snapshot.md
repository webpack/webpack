## tokenizes: tokens

```
ident[0,4] colon[4,5] function[5,9|5,8] ident[9,12] right-parenthesis[12,13] colon[13,14] function[14,18|14,17] ident[18,22] right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Ident[0,4] value="body"
    prelude[1]: Colon[4,5] value=":"
    prelude[2]: Function[5,13] name="not" name[5,8]
      value: Ident[9,12] value="div"
    prelude[3]: Colon[13,14] value=":"
    prelude[4]: Function[14,23] name="not" name[14,17]
      value: Ident[18,22] value="span"
    prelude[5]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
body:not(div):not(span) {
}

```

## prints {"mode":"copy"}: code

```
body:not(div):not(span) {}
```
