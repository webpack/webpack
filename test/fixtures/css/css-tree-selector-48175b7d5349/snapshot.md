## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] ident[13,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="-webkit-any" name[1,12]
      value: Ident[13,17] value="test"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-any(test) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-webkit-any(test){color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-any(test){color:red}
```
