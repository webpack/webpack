## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] ident[12,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="nth-child" name[2,11]
      value: Ident[12,14] value="-n"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(-n) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(-n) {}
```
