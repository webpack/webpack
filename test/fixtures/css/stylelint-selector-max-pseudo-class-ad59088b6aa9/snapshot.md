## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] ident[7,18] colon[18,19] function[19,24|19,23] ident[24,26] right-parenthesis[26,27] right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[29,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,28] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,18] value="first-child"
      value[2]: Colon[18,19] value=":"
      value[3]: Function[19,27] name="lang" name[19,23]
        value: Ident[24,26] value="en"
    prelude[3]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
a:not(:first-child:lang(en)) {
}

```

## prints {"mode":"copy"}: code

```
a:not(:first-child:lang(en)) {}
```
