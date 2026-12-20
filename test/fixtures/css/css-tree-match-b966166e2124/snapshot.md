## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] number[8,9]integer whitespace[9,10] number[10,11]integer whitespace[11,12] ident[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value[0]: Ident[4,7] value="foo"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Number[8,9] value=1 integer value[8,9]
      value[3]: Whitespace[9,10] value=" "
      value[4]: Number[10,11] value=2 integer value[10,11]
      value[5]: Whitespace[11,12] value=" "
      value[6]: Ident[12,13] value="x"
      value[7]: Whitespace[13,14] value=" "
      value[8]: Ident[14,15] value="x"
      value[9]: Whitespace[15,16] value=" "
      value[10]: Ident[16,17] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo 1 2 x x x;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo 1 2 x x x}
```

## prints {"mode":"copy"}: code

```
a{p:foo 1 2 x x x}
```
