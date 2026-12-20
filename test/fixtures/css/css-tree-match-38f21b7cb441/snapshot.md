## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] ident[9,10] comma[10,11] whitespace[11,12] ident[12,13] right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Function[4,14] name="func" name[4,8]
        value[0]: Ident[9,10] value="a"
        value[1]: Comma[10,11] value=","
        value[2]: Whitespace[11,12] value=" "
        value[3]: Ident[12,13] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  p: func(a, b);
}

```

## prints {"mode":"minify"}: code

```
a{p:func(a,b)}
```

## prints {"mode":"copy"}: code

```
a{p:func(a, b)}
```
