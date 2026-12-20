## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] ident[7,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="where" name[1,6]
      value: Ident[7,11] value="test"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
:where(test) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:where(test){color:red}
```

## prints {"mode":"copy"}: code

```
:where(test){color:red}
```
