## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] function[4,8|4,7] ident[8,14] right-parenthesis[14,15] right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="is" name[1,3]
      value: Function[4,15] name="var" name[4,7]
        value: Ident[8,14] value="--test"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
:is(var(--test)){color:red}
```
