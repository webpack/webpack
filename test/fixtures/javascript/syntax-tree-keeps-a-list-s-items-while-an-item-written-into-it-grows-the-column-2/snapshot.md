## tokenizes: tokens

```
length 1298024, sha256 686d35ad270100b8
var[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] name[9,10] ;[10,11] name[11,12] ;[12,13] name[13,14] ;[14,15] name[15,16] ;[16,17] name[17,18] ;[18,19] name[19,20] ;[20,21] name[21,22] ;[22,23] name[23,24]
…
4,80005] name[80005,80006] ;[80006,80007] name[80007,80008] ;[80008,80009] export[80009,80015] {[80016,80017] name[80018,80019] ,[80019,80020] name[80021,80022] }[80023,80024] ;[80024,80025] end=80025
```

## parses: tree

```
length 3847326, sha256 8592048b962b0848
Program[0,80025] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclara
…
name="a"
      exported: Identifier[80018,80019] name="a"
    specifiers[1]: ExportSpecifier[80021,80022]
      local: Identifier[80021,80022] name="b"
      exported: Identifier[80021,80022] name="b"
```

## prints {"mode":"beautify"}: code

```
length 120026, sha256 cd9b2dfb3b395a1b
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
export { a, b };
```

## prints {"mode":"minify"}: code

```
length 80020, sha256 318bf84035c6a6ef
var a,b;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;
…
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;export{a,b};
```

## prints {"mode":"copy"}: code

```
length 80025, sha256 8568815c1ba99d9f
var a, b;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a
…
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;export { a, b };
```
