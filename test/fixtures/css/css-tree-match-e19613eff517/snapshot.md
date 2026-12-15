## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] right-parenthesis[6,7] ident[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value[0]: Function[4,7] name="a" name[4,5]
      value[1]: Ident[7,8] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a()c;
}

```

## prints {"mode":"minify"}: code

```
a{p:a()c}
```

## prints {"mode":"copy"}: code

```
a{p:a()c}
```
