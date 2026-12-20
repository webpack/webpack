## tokenizes: tokens

```
colon[0,1] function[1,14|1,13] ident[14,17] comma[17,18] ident[18,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,22] name="host-context" name[1,13]
      value[0]: Ident[14,17] value="foo"
      value[1]: Comma[17,18] value=","
      value[2]: Ident[18,21] value="bar"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
:host-context(foo, bar) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host-context(foo,bar){color:red}
```

## prints {"mode":"copy"}: code

```
:host-context(foo,bar){color:red}
```
