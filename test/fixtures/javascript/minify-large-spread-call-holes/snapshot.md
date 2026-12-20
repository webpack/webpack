## tokenizes: tokens

```
length 1028763, sha256 76e2d95d0d4874df
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] name[21,28] .[28,29] name[29,32] ([32,33] name[33,42] .[42,43] name[43,49] )[49,50] ;[50,51] }[52,53] try[54,57] {[58,59] name[61,67] ([67,68] ...[6
…
[70090,70091] {[70092,70093] name[70095,70102] .[70102,70103] name[70103,70106] ([70106,70107] name[70107,70112] .[70112,70113] name[70113,70117] )[70117,70118] ;[70118,70119] }[70120,70121] end=70122
```

## parses: tree

```
length 2510282, sha256 6c1cadc9308e3958
Program[0,70122] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,15] name="spread"
    body: BlockStatement[18,53]
      body: ExpressionStatement[21,51]
        expressi
…
fier[70103,70106] name="log"
            arguments: MemberExpression[70107,70117]
              object: Identifier[70107,70112] name="error"
              property: Identifier[70113,70117] name="name"
```

## prints {"mode":"beautify"}: code

```
length 560137, sha256 42e6079e386b015d
function spread() {
  console.log(arguments.length);
}
try {
  spread(
    ...[
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,

…
     ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
      ,
    ]
  );
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
length 70103, sha256 caac2478957a1bf5
function spread(){console.log(arguments.length)}try{spread(...[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,
…
,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,])}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
length 70103, sha256 caac2478957a1bf5
function spread(){console.log(arguments.length)}try{spread(...[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,
…
,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,])}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
length 70122, sha256 b19cc89b7a302b35
function spread() {
	console.log(arguments.length);
}
try {
	spread(...[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,
…
,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]);
} catch (error) {
	console.log(error.name);
}

```
