## tokenizes: tokens

```
length 1581, sha256 d0d344cd3f0982eb
const[0,5] name[6,11] =[12,13] num[14,15] ;[15,16] void[17,21] num[22,23] ;[23,24] void[25,29] num[30,31] ;[31,32] void[33,37] num[38,39] ;[39,40] void[41,45] num[46,47] ;[47,48] void[49,53] num[54,55
…
11] ;[311,312] void[313,317] num[318,319] ;[319,320] void[321,325] num[326,327] ;[327,328] void[329,333] num[334,335] ;[335,336] const[337,342] name[343,347] =[348,349] num[350,351] ;[351,352] end=352
```

## parses: tree

```
length 6486, sha256 7a93b96b2fb5166b
Program[0,352] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,11] name="early"
      init: Literal[14,15] value
…
lue=0 raw="0"
  body[41]: VariableDeclaration[337,352] kind="const"
    declarations: VariableDeclarator[343,351]
      id: Identifier[343,347] name="late"
      init: Literal[350,351] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const early = 1;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
void 0;
const late = 2;
```

## prints {"mode":"minify"}: code

```
const early=1;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;void 0;const late=2;
```
