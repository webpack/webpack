## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] function[13,17|13,16] ident[17,23] right-parenthesis[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[25,36]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,25] name="-webkit-any" name[1,12]
      value: Function[13,24] name="var" name[13,16]
        value: Ident[17,23] value="--test"
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-any(var(--test)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-webkit-any(var(--test)){color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-any(var(--test)){color:red}
```
