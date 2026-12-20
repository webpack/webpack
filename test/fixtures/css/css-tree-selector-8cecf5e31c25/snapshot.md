## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] ident[6,9] comma[9,10] ident[10,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="host" name[1,5]
      value[0]: Ident[6,9] value="foo"
      value[1]: Comma[9,10] value=","
      value[2]: Ident[10,13] value="bar"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
:host(foo, bar) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host(foo,bar){color:red}
```

## prints {"mode":"copy"}: code

```
:host(foo,bar){color:red}
```
