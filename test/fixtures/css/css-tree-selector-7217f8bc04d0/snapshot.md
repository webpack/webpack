## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] comma[10,11] delim[11,12] ident[12,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="slotted" name[2,9]
      value[0]: Comma[10,11] value=","
      value[1]: Delim[11,12] value="."
      value[2]: Ident[12,13] value="b"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
::slotted(, .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::slotted(,.b){color:red}
```

## prints {"mode":"copy"}: code

```
::slotted(,.b){color:red}
```
