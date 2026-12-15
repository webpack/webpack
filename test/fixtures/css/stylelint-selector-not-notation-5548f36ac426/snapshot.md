## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,6] comma[6,7] whitespace[7,8] ident[8,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="not" name[1,4]
      value[0]: Ident[5,6] value="a"
      value[1]: Comma[6,7] value=","
      value[2]: Whitespace[7,8] value=" "
      value[3]: Ident[8,11] value="div"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(a, div) {
}

```

## prints {"mode":"copy"}: code

```
:not(a, div) {}
```
