## tokenizes: tokens

```
length 1197858, sha256 f410ecae3a7bd650
left-curly-bracket[0,1] ident[1,2] colon[2,3] semicolon[3,4] ident[4,5] colon[5,6] semicolon[6,7] ident[7,8] colon[8,9] semicolon[9,10] ident[10,11] colon[11,12] semicolon[12,13] ident[13,14] colon[14
…
59993,59994] semicolon[59994,59995] ident[59995,59996] colon[59996,59997] semicolon[59997,59998] ident[59998,59999] colon[59999,60000] semicolon[60000,60001] right-curly-bracket[60001,60002] end=60002
```

## parses: tree

```
length 1514148, sha256 ba848bb8ea815ee4
Stylesheet[0,60002]
  rules: QualifiedRule[0,60002] block[0,60002]
    declarations[0]: Declaration[1,3] name="a" name[1,2]
    declarations[1]: Declaration[4,6] name="a" name[4,5]
    declarations[2]
…
ration[59992,59994] name="a" name[59992,59993]
    declarations[19998]: Declaration[59995,59997] name="a" name[59995,59996]
    declarations[19999]: Declaration[59998,60000] name="a" name[59998,59999]
```

## prints {"mode":"beautify"}: code

```
length 140005, sha256 b2859088e78865c9
 {
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
 
…
;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
  a: ;
}

```

## prints {"mode":"copy"}: code

```
length 60002, sha256 d3a02ed95db7cd66
{a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a
…
;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;a:;}
```

## prints {"visit":{"types":["QualifiedRule"],"fields":["fieldCount:declarations"]}}: visits

```
QualifiedRule[0,0] fieldCount:declarations=0
/QualifiedRule
```
