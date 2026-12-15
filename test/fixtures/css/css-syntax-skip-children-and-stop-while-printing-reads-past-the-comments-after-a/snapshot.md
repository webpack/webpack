## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* ident[5,6] left-curly-bracket[6,7] comment[7,12|9,10|7,9]/* ident[12,13] colon[13,14] number[14,15]integer semicolon[15,16] comment[16,21|18,19|16,18]/* right-curly-bracket[21,22] comment[22,27|24,25|22,24]/* ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[5,33]
  rules[0]: QualifiedRule[5,22] block[6,22]
    prelude: Ident[5,6] value="x"
    declarations: Declaration[12,15] name="y" name[12,13] value[14,15]
      value: Number[14,15] value=1 integer value[14,15]
  rules[1]: QualifiedRule[27,33] block[28,33]
    prelude: Ident[27,28] value="z"
    declarations: Declaration[29,32] name="w" name[29,30] value[31,32]
      value: Number[31,32] value=2 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
/*a*/
x {
  /*b*/
  y: 1; /*c*/
} /*d*/
z {
  w: 2;
}

```

## prints {"mode":"minify"}: code

```
x{y:1}z{w:2}
```

## prints {"mode":"minify","visit":{"types":["Comment"],"exit":false,"at":[{"type":"Comment","do":"stop"}]}}: visits

```
Comment[0,5] !stop
```

## prints {"visit":{"types":["Comment"],"exit":false,"at":[{"type":"Comment","do":"stop"}]}}: visits

```
Comment[0,5] !stop
```

## prints {"mode":"minify","visit":{"types":["Comment"],"exit":false,"at":[{"type":"Comment","do":"stop"}]}}: code

```
x{y:1}z{w:2}
```

## prints {"mode":"copy"}: code

```
/*a*/x{/*b*/y:1;/*c*/}/*d*/z{w:2}
```
