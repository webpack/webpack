## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] ident[7,8] right-curly-bracket[8,9] right-curly-bracket[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] ident[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules[0]: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="b" name[2,3] value[4,9]
      value: SimpleBlock[4,9] value="{"
        value[0]: Ident[5,6] value="b"
        value[1]: Colon[6,7] value=":"
        value[2]: Ident[7,8] value="c"
  rules[1]: QualifiedRule[10,16] block[11,16]
    prelude: Ident[10,11] value="a"
    declarations: Declaration[12,15] name="b" name[12,13] value[14,15]
      value: Ident[14,15] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: {
    b: c;
  };
}
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{b:{b:c}}a{b:c}
```

## prints {"mode":"minify","as":"block-contents"}: code

```
a{b:{b:c}}a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:{b:c}}a{b:c}
```
