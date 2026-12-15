## tokenizes: tokens

```
colon[0,1] function[1,14|1,13] function[14,18|14,17] ident[18,24] right-parenthesis[24,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[26,37]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,26] name="host-context" name[1,13]
      value: Function[14,25] name="var" name[14,17]
        value: Ident[18,24] value="--test"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
:host-context(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host-context(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
:host-context(var(--test)){color:red}
```
