## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] function[9,13|9,12] ident[13,19] right-parenthesis[19,20] right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,21] name="matches" name[1,8]
      value: Function[9,20] name="var" name[9,12]
        value: Ident[13,19] value="--test"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
:matches(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:matches(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
:matches(var(--test)){color:red}
```
