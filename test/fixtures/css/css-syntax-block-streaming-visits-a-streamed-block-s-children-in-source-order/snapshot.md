## tokenizes: tokens

```
length 766013, sha256 07fcf2ae85f2722d
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,16] colon[16,17] ident[17,19] semicolon[19,20] delim[20,21] ident[21,23] delim[23,24] ident[24,26] colon[26,27] ident
…
49,93452] semicolon[93452,93453] ident[93453,93459] colon[93459,93460] dimension[93460,93466|93460,93464|93464,93466]integer right-curly-bracket[93466,93467] right-curly-bracket[93467,93468] end=93468
```

## parses: tree

```
length 1510228, sha256 3b19b16a8db4de55
Stylesheet[0,93468]
  rules: AtRule[0,93468] name="media" name[1,6] block[13,93468]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    declarations[0]: Declaratio
…
    declarations[1]: Declaration[93453,93466] name="margin" name[93453,93459] value[93460,93466]
        value: Dimension[93460,93466] name="px" value=1800 integer name[93464,93466] value[93460,93464]
```

## prints {"mode":"beautify"}: code

```
length 140271, sha256 773e9bba457a3594
@media screen {
  p0: v0;
  .c0 > d0:hover {
    color: red;
    margin: 1px;
  }
  p1: v1;
  .c1 > d1:hover {
    color: red;
    margin: 2px;
  }
  p2: v2;
  .c2 > d2:hover {
    color: red;
    mar
…
color: red;
    margin: 1798px;
  }
  p1798: v1798;
  .c1798 > d1798:hover {
    color: red;
    margin: 1799px;
  }
  p1799: v1799;
  .c1799 > d1799:hover {
    color: red;
    margin: 1800px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 93468, sha256 cb21712746acdc13
@media screen{p0:v0;.c0>d0:hover{color:red;margin:1px}p1:v1;.c1>d1:hover{color:red;margin:2px}p2:v2;.c2>d2:hover{color:red;margin:3px}p3:v3;.c3>d3:hover{color:red;margin:4px}p4:v4;.c4>d4:hover{color:r
…
796:hover{color:red;margin:1797px}p1797:v1797;.c1797>d1797:hover{color:red;margin:1798px}p1798:v1798;.c1798>d1798:hover{color:red;margin:1799px}p1799:v1799;.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"copy"}: code

```
length 93468, sha256 cb21712746acdc13
@media screen{p0:v0;.c0>d0:hover{color:red;margin:1px}p1:v1;.c1>d1:hover{color:red;margin:2px}p2:v2;.c2>d2:hover{color:red;margin:3px}p3:v3;.c3>d3:hover{color:red;margin:4px}p4:v4;.c4>d4:hover{color:r
…
796:hover{color:red;margin:1797px}p1797:v1797;.c1797>d1797:hover{color:red;margin:1798px}p1798:v1798;.c1798>d1798:hover{color:red;margin:1799px}p1799:v1799;.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 93468, sha256 cb21712746acdc13
@media screen{p0:v0;.c0>d0:hover{color:red;margin:1px}p1:v1;.c1>d1:hover{color:red;margin:2px}p2:v2;.c2>d2:hover{color:red;margin:3px}p3:v3;.c3>d3:hover{color:red;margin:4px}p4:v4;.c4>d4:hover{color:r
…
796:hover{color:red;margin:1797px}p1797:v1797;.c1797>d1797:hover{color:red;margin:1798px}p1798:v1798;.c1798>d1798:hover{color:red;margin:1799px}p1799:v1799;.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 821718, sha256 3bea0189399c94eb
AtRule[0,6] index=0 rangeOf:block=[13,6] fieldCount:declarations=0 fieldCount:rules=0
Declaration[14,19] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
QualifiedR
…
lock=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[93453,93466] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
```
