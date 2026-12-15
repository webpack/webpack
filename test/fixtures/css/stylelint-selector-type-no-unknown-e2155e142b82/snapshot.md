## tokenizes: tokens

```
colon[0,1] function[1,29|1,28] ident[29,32] right-parenthesis[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[34,36]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,33] name="active-view-transition-type" name[1,28]
      value: Ident[29,32] value="foo"
    prelude[2]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
:active-view-transition-type(foo) {
}

```

## prints {"mode":"copy"}: code

```
:active-view-transition-type(foo) {}
```
