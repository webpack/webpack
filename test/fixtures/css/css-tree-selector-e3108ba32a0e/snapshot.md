## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] comma[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,11] name="where" name[1,6]
      value[0]: Comma[7,8] value=","
      value[1]: Delim[8,9] value="."
      value[2]: Ident[9,10] value="b"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
:where(, .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:where(,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:where(,.b){color:red}
```
