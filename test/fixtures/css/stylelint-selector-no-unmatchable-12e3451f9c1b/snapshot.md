## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] ident[7,12] colon[12,13] colon[13,14] ident[14,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,26] name="where" name[1,6]
      value[0]: Ident[7,12] value="input"
      value[1]: Colon[12,13] value=":"
      value[2]: Colon[13,14] value=":"
      value[3]: Ident[14,25] value="placeholder"
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
:where(input::placeholder) {
}

```

## prints {"mode":"copy"}: code

```
:where(input::placeholder) {}
```
