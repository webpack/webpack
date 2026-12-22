## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="media" name[1,6] block[8,22]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,15] block[10,15]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,14] name="c" name[11,12] value[13,14]
        value: Number[13,14] value=1 integer value[13,14]
    rules[1]: QualifiedRule[15,21] block[16,21]
      prelude: Ident[15,16] value="b"
      declarations: Declaration[17,20] name="d" name[17,18] value[19,20]
        value: Number[19,20] value=2 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    c: 1;
  }
  b {
    d: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a{c:1}b{d:2}}
```

## prints {"mode":"copy"}: code

```
@media x{a{c:1}b{d:2}}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{top:0;left:0}"]}]}}: code

```
@media x{a{c:1}b{d:2;top:0;left:0}}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{top:0;left:0}"]}]}}: map

```
1:0 @media x{ <- 1:0
1:9 a{c:1}b{d:2;top:0;left:0}} <- 1:9
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{top:0;left:0}"]}]}}: visits

```
QualifiedRule[9,15]
QualifiedRule[15,21] !insert
QualifiedRule[22,37]
```
