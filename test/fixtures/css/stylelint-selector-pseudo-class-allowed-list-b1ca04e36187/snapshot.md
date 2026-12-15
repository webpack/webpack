## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] colon[7,8] ident[8,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,18] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Colon[7,8] value=":"
      value[2]: Ident[8,17] value="selection"
    prelude[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a:not(::selection) {
}

```

## prints {"mode":"copy"}: code

```
a:not(::selection) {}
```
