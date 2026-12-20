## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] whitespace[6,7] ident[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Function[4,14] name="a" name[4,5]
        value[0]: Whitespace[6,7] value=" "
        value[1]: Ident[7,8] value="b"
        value[2]: Whitespace[8,9] value=" "
        value[3]: Ident[9,10] value="b"
        value[4]: Whitespace[10,11] value=" "
        value[5]: Ident[11,12] value="b"
        value[6]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  p: a(b b b);
}

```

## prints {"mode":"minify"}: code

```
a{p:a(b b b)}
```

## prints {"mode":"copy"}: code

```
a{p:a( b b b )}
```
