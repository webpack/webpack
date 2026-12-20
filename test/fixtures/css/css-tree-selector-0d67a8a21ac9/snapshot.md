## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] comma[7,8] right-parenthesis[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,7] value="a"
      value[2]: Comma[7,8] value=","
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(.a,) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(.a,){color:red}
```

## prints {"mode":"copy"}: code

```
:not(.a,){color:red}
```
