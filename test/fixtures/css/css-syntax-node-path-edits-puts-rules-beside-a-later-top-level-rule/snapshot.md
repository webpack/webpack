## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="c" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="b"
    declarations: Declaration[8,11] name="d" name[8,9] value[10,11]
      value: Number[10,11] value=2 integer value[10,11]
  rules[2]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="e"
    declarations: Declaration[14,17] name="f" name[14,15] value[16,17]
      value: Number[16,17] value=3 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  c: 1;
}
b {
  d: 2;
}
e {
  f: 3;
}

```

## prints {"mode":"minify"}: code

```
a{c:1}b{d:2}e{f:3}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","z{top:0}"]}]}}: code

```
a{c:1}z{top:0}b{d:2}e{f:3}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","z{top:0}"]}]}}: map

```
1:0 a{c:1} <- 1:0
1:6 z{top:0} <- 1:6
1:14 b{d:2} <- 1:6
1:20 e{f:3} <- 1:12
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","z{top:0}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,26]
QualifiedRule[12,18]
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{d:2}"]}]}}: code

```
a{c:1}b{d:2}e{f:3}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{d:2}"]}]}}: map

```
1:0 a{c:1} <- 1:0
1:6 b{d:2} <- 1:6
1:12 e{f:3} <- 1:12
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{d:2}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,24]
QualifiedRule[12,18]
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","z{top:0}"]}]}}: code

```
a{c:1}b{d:2}z{top:0}e{f:3}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","z{top:0}"]}]}}: map

```
1:0 a{c:1} <- 1:0
1:6 b{d:2} <- 1:6
1:12 z{top:0} <- 1:6
1:20 e{f:3} <- 1:12
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","z{top:0}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,26]
QualifiedRule[12,18]
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","b{d:2}"]}]}}: code

```
a{c:1}b{d:2}e{f:3}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","b{d:2}"]}]}}: map

```
1:0 a{c:1} <- 1:0
1:6 b{d:2} <- 1:6
1:12 e{f:3} <- 1:12
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","b{d:2}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,24]
QualifiedRule[12,18]
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","z{top:0}"]}]}}: code

```
a {
  c: 1;
}
z {
  top: 0;
}
b {
  d: 2;
}
e {
  f: 3;
}

```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","z{top:0}"]}]}}: map

```
1:0 a {\n <- 1:0
2:0   c: 1;\n <- nothing
3:0 }\n <- nothing
4:0 z {\n <- 1:6
5:0   top: 0;\n <- nothing
6:0 }\n <- nothing
7:0 b {\n <- 1:6
8:0   d: 2;\n <- nothing
9:0 }\n <- nothing
10:0 e {\n <- 1:12
11:0   f: 3;\n <- nothing
12:0 }\n <- nothing
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","z{top:0}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,26]
QualifiedRule[12,18]
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{d:2}"]}]}}: code

```
a {
  c: 1;
}
b {
  d: 2;
}
b {
  d: 2;
}
e {
  f: 3;
}

```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{d:2}"]}]}}: map

```
1:0 a {\n <- 1:0
2:0   c: 1;\n <- nothing
3:0 }\n <- nothing
4:0 b {\n <- 1:6
5:0   d: 2;\n <- nothing
6:0 }\n <- nothing
7:0 b {\n <- 1:6
8:0   d: 2;\n <- nothing
9:0 }\n <- nothing
10:0 e {\n <- 1:12
11:0   f: 3;\n <- nothing
12:0 }\n <- nothing
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["before","b{d:2}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,24]
QualifiedRule[12,18]
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","z{top:0}"]}]}}: code

```
a {
  c: 1;
}
b {
  d: 2;
}
z {
  top: 0;
}
e {
  f: 3;
}

```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","z{top:0}"]}]}}: map

```
1:0 a {\n <- 1:0
2:0   c: 1;\n <- nothing
3:0 }\n <- nothing
4:0 b {\n <- 1:6
5:0   d: 2;\n <- nothing
6:0 }\n <- nothing
7:0 z {\n <- 1:6
8:0   top: 0;\n <- nothing
9:0 }\n <- nothing
10:0 e {\n <- 1:12
11:0   f: 3;\n <- nothing
12:0 }\n <- nothing
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","z{top:0}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,26]
QualifiedRule[12,18]
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","b{d:2}"]}]}}: code

```
a {
  c: 1;
}
b {
  d: 2;
}
b {
  d: 2;
}
e {
  f: 3;
}

```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","b{d:2}"]}]}}: map

```
1:0 a {\n <- 1:0
2:0   c: 1;\n <- nothing
3:0 }\n <- nothing
4:0 b {\n <- 1:6
5:0   d: 2;\n <- nothing
6:0 }\n <- nothing
7:0 b {\n <- 1:6
8:0   d: 2;\n <- nothing
9:0 }\n <- nothing
10:0 e {\n <- 1:12
11:0   f: 3;\n <- nothing
12:0 }\n <- nothing
```

## prints {"mode":"beautify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","nth":1,"do":"insert","args":["after","b{d:2}"]}]}}: visits

```
QualifiedRule[0,6]
QualifiedRule[6,12] !insert
QualifiedRule[18,24]
QualifiedRule[12,18]
```

## prints {"mode":"copy"}: code

```
a{c:1}b{d:2}e{f:3}
```
