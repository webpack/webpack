## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] whitespace[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,14] block[9,14]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Whitespace[4,5] value=" "
      prelude[3]: Ident[5,8] value="foo"
      prelude[4]: Whitespace[8,9] value=" "
      declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
        value: Number[12,13] value=1 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  b: foo {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b: foo{x:1}}
```

## prints {"mode":"copy"}: code

```
a{b: foo {x:1}}
```
