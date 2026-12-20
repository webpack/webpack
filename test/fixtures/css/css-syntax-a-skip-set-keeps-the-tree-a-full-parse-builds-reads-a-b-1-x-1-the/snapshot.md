## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] whitespace[4,5] number[5,6]integer whitespace[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,12] block[7,12]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Whitespace[4,5] value=" "
      prelude[3]: Number[5,6] value=1 integer value[5,6]
      prelude[4]: Whitespace[6,7] value=" "
      declarations: Declaration[8,11] name="x" name[8,9] value[10,11]
        value: Number[10,11] value=1 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  b: 1 {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b: 1{x:1}}
```

## prints {"mode":"copy"}: code

```
a{b: 1 {x:1}}
```
