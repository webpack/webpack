## tokenizes: tokens

```
colon[0,1] function[1,14|1,13] ident[14,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="host-context" name[1,13]
      value: Ident[14,18] value="test"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
:host-context(test) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host-context(test){color:red}
```

## prints {"mode":"copy"}: code

```
:host-context(test){color:red}
```
