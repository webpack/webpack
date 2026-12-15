## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] function[7,11|7,10] ident[11,17] right-parenthesis[17,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="where" name[1,6]
      value: Function[7,18] name="var" name[7,10]
        value: Ident[11,17] value="--test"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
:where(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:where(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
:where(var(--test)){color:red}
```
