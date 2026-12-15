## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] ident[6,8] right-parenthesis[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="lang" name[1,5]
      value: Ident[6,8] value="en"
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
:lang(en) {
}

```

## prints {"mode":"copy"}: code

```
:lang(en) {}
```
