## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] whitespace[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,9] block[4,9]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Colon[3,4] value=":"
      declarations: Declaration[5,8] name="x" name[5,6] value[7,8]
        value: Number[7,8] value=1 integer value[7,8]
```

## parses: errors

```
warning[13,14]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  b: {
    x: 1;
  }
  foo;
}

```

## prints {"mode":"minify"}: code

```
a{b:{x:1}foo}
```

## prints {"mode":"copy"}: code

```
a{b:{x:1} foo}
```
