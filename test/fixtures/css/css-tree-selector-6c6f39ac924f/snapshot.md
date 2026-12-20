## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] delim[10,11] ident[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,13] name="SloTted" name[2,9]
      value[0]: Delim[10,11] value="."
      value[1]: Ident[11,12] value="a"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
::slotted(.a) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::slotted(.a){color:red}
```

## prints {"mode":"copy"}: code

```
::SloTted(.a){color:red}
```
