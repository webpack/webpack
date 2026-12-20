## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] ident[12,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,17] name="nth-child" name[2,11]
      value: Ident[12,16] value="even"
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(even) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(even) {}
```
