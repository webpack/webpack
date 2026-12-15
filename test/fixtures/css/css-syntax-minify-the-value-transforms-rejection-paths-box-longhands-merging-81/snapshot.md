## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] colon[7,8] ident[8,29] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[30,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,30] name="not" name[3,6]
      value[0]: Colon[7,8] value=":"
      value[1]: Ident[8,29] value="-ms-input-placeholder"
    declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
      value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:not(:-ms-input-placeholder) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:not(:-ms-input-placeholder){color:red}
```

## prints {"mode":"copy"}: code

```
.a:not(:-ms-input-placeholder){color:red}
```
