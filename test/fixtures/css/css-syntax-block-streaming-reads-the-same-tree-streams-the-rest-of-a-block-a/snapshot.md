## tokenizes: tokens

```
length 701110, sha256 13e1fb28cd55de3f
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,5] colon[5,6] number[6,7]integer whitespace[7,8] number[8,9]integer whitespace[9,10] number[10,11]integer whitespace[11,12
…
4,30005] ident[30005,30006] left-curly-bracket[30006,30007] right-curly-bracket[30007,30008] ident[30008,30009] colon[30009,30010] number[30010,30011]integer right-curly-bracket[30011,30012] end=30012
```

## parses: tree

```
length 1603283, sha256 abffe9a60f48c0c9
Stylesheet[0,30012]
  rules: QualifiedRule[0,30012] block[1,30012]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,30005] block[3,30005]
      prelude: Ident[2,3] value="b"
      decla
…
      prelude: Ident[30005,30006] value="e"
    declarations: Declaration[30008,30011] name="d" name[30008,30009] value[30010,30011]
      value: Number[30010,30011] value=1 integer value[30010,30011]
```

## prints {"mode":"beautify"}: code

```
length 48034, sha256 b13a7ac7e875f25e
a {
  b {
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
    c: 1 2 3 4
…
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
  }
  e {
  }
  d: 1;
}

```

## prints {"mode":"minify"}: code

```
a{b{c:1 2 3 4}d:1}
```

## prints {"mode":"copy"}: code

```
length 30012, sha256 983a0fa91a34eb8a
a{b{c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 
…
4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;c:1 2 3 4;}e{}d:1}
```

## prints {"visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["name"]}}: visits

```
length 138962, sha256 53ef37abcba67059
QualifiedRule[0,0] name=""
QualifiedRule[2,2] name=""
Declaration[4,13] name="c"
/Declaration
Declaration[14,23] name="c"
/Declaration
Declaration[24,33] name="c"
/Declaration
Declaration[34,43] name=
…
993] name="c"
/Declaration
Declaration[29994,30003] name="c"
/Declaration
/QualifiedRule
QualifiedRule[30005,30008] name=""
/QualifiedRule
Declaration[30008,30011] name="d"
/Declaration
/QualifiedRule
```
