## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="ENV" name[8,11]
        value: Ident[12,31] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
a {
  color: ENV(safe-area-inset-top);
}

```

## prints {"mode":"minify"}: code

```
a{color:ENV(safe-area-inset-top)}
```

## prints {"mode":"copy"}: code

```
a{color:ENV(safe-area-inset-top)}
```
