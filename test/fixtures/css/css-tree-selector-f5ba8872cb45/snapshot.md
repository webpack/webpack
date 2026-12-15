## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] delim[6,7] ident[7,8] right-parenthesis[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="hOsT" name[1,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,8] value="a"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
:host(.a) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host(.a){color:red}
```

## prints {"mode":"copy"}: code

```
:hOsT(.a){color:red}
```
