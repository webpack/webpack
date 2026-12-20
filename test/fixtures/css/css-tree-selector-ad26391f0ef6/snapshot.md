## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,6] comma[6,7] comma[7,8] right-parenthesis[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,6] value="a"
      value[2]: Comma[6,7] value=","
      value[3]: Comma[7,8] value=","
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.a, ,) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(.a,,){color:red}
```

## prints {"mode":"copy"}: code

```
:is(.a,,){color:red}
```
