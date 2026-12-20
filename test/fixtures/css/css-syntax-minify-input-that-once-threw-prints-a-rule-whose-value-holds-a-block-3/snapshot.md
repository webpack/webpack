## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,16] block[7,16]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,15] name="b" name[8,9] value[10,15]
      value: SimpleBlock[10,15] value="{"
        value[0]: Ident[11,12] value="b"
        value[1]: Colon[12,13] value=":"
        value[2]: Ident[13,14] value="c"
  rules[2]: QualifiedRule[16,22] block[17,22]
    prelude: Ident[16,17] value="a"
    declarations: Declaration[18,21] name="b" name[18,19] value[20,21]
      value: Ident[20,21] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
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
a{b:c;b:{b:c}}a{b:c}
```

## prints {"mode":"minify","as":"block-contents"}: code

```
a{b:{b:c}}a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{b:{b:c}}a{b:c}
```
