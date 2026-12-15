## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] function[6,10|6,9] ident[10,16] right-parenthesis[16,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="host" name[1,5]
      value: Function[6,17] name="var" name[6,9]
        value: Ident[10,16] value="--test"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:host(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
:host(var(--test)){color:red}
```
