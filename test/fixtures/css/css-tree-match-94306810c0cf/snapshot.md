## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] function[6,8|6,7] right-parenthesis[8,9] right-parenthesis[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: Function[4,10] name="a" name[4,5]
        value: Function[6,9] name="c" name[6,7]
```

## prints {"mode":"beautify"}: code

```
a {
  p: a(c());
}

```

## prints {"mode":"minify"}: code

```
a{p:a(c())}
```

## prints {"mode":"copy"}: code

```
a{p:a(c())}
```
