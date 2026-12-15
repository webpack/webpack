## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] function[5,9|5,8] ident[9,15] right-parenthesis[15,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="not" name[1,4]
      value: Function[5,16] name="var" name[5,8]
        value: Ident[9,15] value="--test"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
:not(var(--test)){color:red}
```
