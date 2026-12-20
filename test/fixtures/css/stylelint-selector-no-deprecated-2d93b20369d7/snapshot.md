## tokenizes: tokens

```
colon[0,1] function[1,10|1,9] ident[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="contains" name[1,9]
      value: Ident[10,11] value="a"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:contains(a) {
}

```

## prints {"mode":"copy"}: code

```
:contains(a) {}
```
