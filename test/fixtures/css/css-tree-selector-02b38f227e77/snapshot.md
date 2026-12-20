## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] right-parenthesis[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,7] name="host" name[1,5]
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
:host() {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host(){color:red}
```

## prints {"mode":"copy"}: code

```
:host(){color:red}
```
