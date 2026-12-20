## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] left-square-bracket[5,6] ident[6,11] right-square-bracket[11,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="not" name[1,4]
      value: SimpleBlock[5,12] value="["
        value: Ident[6,11] value="title"
    prelude[2]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
:not([title]) {
}

```

## prints {"mode":"copy"}: code

```
:not([title]) {}
```
