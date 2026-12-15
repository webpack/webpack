## tokenizes: tokens

```
colon[0,1] function[1,10|1,9] ident[10,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="contains" name[1,9]
      value: Ident[10,15] value="popup"
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
:contains(popup) {
}

```

## prints {"mode":"copy"}: code

```
:contains(popup) {}
```
