## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] ident[7,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,14] value="checked"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a:not(:checked) {
}

```

## prints {"mode":"copy"}: code

```
a:not(:checked) {}
```
