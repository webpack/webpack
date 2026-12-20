## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] ident[6,7] whitespace[7,8] function[8,10|8,9] ident[10,11] right-parenthesis[11,12] comma[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] function[16,18|16,17] ident[18,19] right-parenthesis[19,20] right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="a" name[4,5]
        value[0]: Ident[6,7] value="b"
        value[1]: Whitespace[7,8] value=" "
        value[2]: Function[8,12] name="c" name[8,9]
          value: Ident[10,11] value="d"
        value[3]: Comma[12,13] value=","
        value[4]: Whitespace[13,14] value=" "
        value[5]: Ident[14,15] value="b"
        value[6]: Whitespace[15,16] value=" "
        value[7]: Function[16,20] name="c" name[16,17]
          value: Ident[18,19] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a(b c(d), b c(d));
}

```

## prints {"mode":"minify"}: code

```
a{p:a(b c(d),b c(d))}
```

## prints {"mode":"copy"}: code

```
a{p:a(b c(d), b c(d))}
```
