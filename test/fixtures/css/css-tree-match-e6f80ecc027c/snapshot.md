## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] ident[6,7] whitespace[7,8] function[8,10|8,9] ident[10,11] right-parenthesis[11,12] right-parenthesis[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Function[4,13] name="a" name[4,5]
        value[0]: Ident[6,7] value="b"
        value[1]: Whitespace[7,8] value=" "
        value[2]: Function[8,12] name="c" name[8,9]
          value: Ident[10,11] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a(b c(d));
}

```

## prints {"mode":"minify"}: code

```
a{p:a(b c(d))}
```

## prints {"mode":"copy"}: code

```
a{p:a(b c(d))}
```
