## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,24|2,23] ident[24,27] right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[29,31]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,28] name="view-transition-group" name[2,23]
      value: Ident[24,27] value="qux"
    prelude[3]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
::view-transition-group(qux) {
}

```

## prints {"mode":"copy"}: code

```
::view-transition-group(qux) {}
```
