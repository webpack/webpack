## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] number[6,7]integer right-parenthesis[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="lang" name[1,5]
      value: Number[6,7] value=1 integer value[6,7]
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
:lang(1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:lang(1){color:red}
```

## prints {"mode":"copy"}: code

```
:lang(1){color:red}
```
