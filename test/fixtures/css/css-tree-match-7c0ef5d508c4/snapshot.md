## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] left-parenthesis[6,7] ident[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] ident[11,12] right-parenthesis[12,13] ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value[0]: Ident[4,5] value="a"
      value[1]: Whitespace[5,6] value=" "
      value[2]: SimpleBlock[6,13] value="("
        value[0]: Ident[7,8] value="b"
        value[1]: Whitespace[8,9] value=" "
        value[2]: Ident[9,10] value="b"
        value[3]: Whitespace[10,11] value=" "
        value[4]: Ident[11,12] value="b"
      value[3]: Ident[13,14] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a (b b b)c;
}

```

## prints {"mode":"minify"}: code

```
a{p:a (b b b)c}
```

## prints {"mode":"copy"}: code

```
a{p:a (b b b)c}
```
