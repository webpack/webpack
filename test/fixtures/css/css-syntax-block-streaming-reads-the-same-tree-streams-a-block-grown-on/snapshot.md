## tokenizes: tokens

```
length 701026, sha256 f0b4c915d04e8745
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] right-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] number[11,
…
0001,30002]integer whitespace[30002,30003] number[30003,30004]integer semicolon[30004,30005] ident[30005,30006] colon[30006,30007] number[30007,30008]integer right-curly-bracket[30008,30009] end=30009
```

## parses: tree

```
length 1555186, sha256 22fc69a13081ab15
Stylesheet[0,30009]
  rules: QualifiedRule[0,30009] block[1,30009]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,5] block[3,5]
      prelude: Ident[2,3] value="b"
    declarations[0]: D
…
4] value=4 integer value[30003,30004]
    declarations[3000]: Declaration[30005,30008] name="d" name[30005,30006] value[30007,30008]
      value: Number[30007,30008] value=1 integer value[30007,30008]
```

## prints {"mode":"beautify"}: code

```
length 42024, sha256 b646c6fec0333982
a {
  b {
  }
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c:
…
 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  c: 1 2 3 4;
  d: 1;
}

```

## prints {"mode":"minify"}: code

```
a{c:1 2 3 4;d:1}
```

## prints {"mode":"copy"}: code

```
length 30009, sha256 4abc3306cb4cbe75
a{b{}c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2
…
2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;d:1}
```

## prints {"visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["name"]}}: visits

```
length 138912, sha256 96fe4c2b3266ff72
QualifiedRule[0,0] name=""
QualifiedRule[2,5] name=""
/QualifiedRule
Declaration[5,14] name="c"
/Declaration
Declaration[15,24] name="c"
/Declaration
Declaration[25,34] name="c"
/Declaration
Declarati
…
claration[29975,29984] name="c"
/Declaration
Declaration[29985,29994] name="c"
/Declaration
Declaration[29995,30004] name="c"
/Declaration
Declaration[30005,30008] name="d"
/Declaration
/QualifiedRule
```
