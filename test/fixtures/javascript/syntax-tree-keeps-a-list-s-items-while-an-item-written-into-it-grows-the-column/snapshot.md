## tokenizes: tokens

```
length 1297991, sha256 cae938f370ab718f
var[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] name[9,10] ;[10,11] name[11,12] ;[12,13] name[13,14] ;[14,15] name[15,16] ;[16,17] name[17,18] ;[18,19] name[19,20] ;[20,21] name[21,22] ;[22,23] name[23,24]
…
2,80003] name[80003,80004] ;[80004,80005] name[80005,80006] ;[80006,80007] name[80007,80008] ;[80008,80009] export[80009,80015] {[80016,80017] name[80018,80019] }[80020,80021] ;[80021,80022] end=80022
```

## parses: tree

```
length 3847180, sha256 ded099239f60517b
Program[0,80022] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclara
…
 name="a"
  body[40001]: ExportNamedDeclaration[80009,80022]
    specifiers: ExportSpecifier[80018,80019]
      local: Identifier[80018,80019] name="a"
      exported: Identifier[80018,80019] name="a"
```

## prints {"mode":"beautify"}: code

```
length 120023, sha256 e5d47ddc46c78199
var a, b;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a
…

a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
export { a };
```

## prints {"mode":"minify"}: code

```
length 80018, sha256 a70d25533c53dd2d
var a,b;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;
…
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;export{a};
```

## prints {"mode":"copy"}: code

```
length 80022, sha256 cdaa9156a67bf406
var a, b;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a
…
;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;export { a };
```
