## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,9] comma[9,10] whitespace[10,11] ident[11,17] right-parenthesis[17,18] colon[18,19] ident[19,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="is" name[1,3]
      value[0]: Ident[4,9] value="label"
      value[1]: Comma[9,10] value=","
      value[2]: Whitespace[10,11] value=" "
      value[3]: Ident[11,17] value="button"
    prelude[2]: Colon[18,19] value=":"
    prelude[3]: Ident[19,26] value="enabled"
    prelude[4]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(label, button):enabled {
}

```

## prints {"mode":"copy"}: code

```
:is(label, button):enabled {}
```
