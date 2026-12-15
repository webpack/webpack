## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] comma[7,8] comma[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,7] value="a"
      value[2]: Comma[7,8] value=","
      value[3]: Comma[8,9] value=","
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(.a, ,) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(.a,,){color:red}
```

## prints {"mode":"copy"}: code

```
:not(.a,,){color:red}
```
