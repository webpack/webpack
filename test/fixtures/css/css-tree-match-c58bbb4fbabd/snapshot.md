## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value[0]: Ident[4,5] value="a"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Ident[6,7] value="b"
      value[3]: Whitespace[7,8] value=" "
      value[4]: Ident[8,9] value="c"
      value[5]: Whitespace[9,10] value=" "
      value[6]: Ident[10,11] value="d"
      value[7]: Whitespace[11,12] value=" "
      value[8]: Ident[12,13] value="e"
      value[9]: Whitespace[13,14] value=" "
      value[10]: Ident[14,15] value="f"
      value[11]: Whitespace[15,16] value=" "
      value[12]: Ident[16,17] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a b c d e f a;
}

```

## prints {"mode":"minify"}: code

```
a{p:a b c d e f a}
```

## prints {"mode":"copy"}: code

```
a{p:a b c d e f a}
```
