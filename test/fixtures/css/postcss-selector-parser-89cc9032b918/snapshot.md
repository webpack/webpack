## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] function[6,10|6,9] ident[10,11] right-parenthesis[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Function[6,12] name="not" name[6,9]
        value: Ident[10,11] value="a"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(:not(a)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(:not(a)){color:red}
```

## prints {"mode":"copy"}: code

```
:not(:not(a)){color:red}
```
