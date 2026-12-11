## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] if[8,10] ([10,11] name[11,12] )[12,13] break[13,18] ;[18,19] else[19,23] {[23,24] function[24,32] name[33,34] ([34,35] )[35,36] {[36,37] }[37,38] }[38,39] }[39,40] for[40,43] ([43,44] ;[44,45] ;[45,46] )[46,47] {[47,48] if[48,50] ([50,51] name[51,52] )[52,53] {[53,54] function[54,62] name[63,64] ([64,65] )[65,66] {[66,67] }[67,68] }[68,69] else[69,73] break[74,79] }[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: ForStatement[0,40]
    body: BlockStatement[7,40]
      body: IfStatement[8,39]
        test: Identifier[11,12] name="x"
        consequent: BreakStatement[13,19]
        alternate: BlockStatement[23,39]
          body: FunctionDeclaration[24,38]
            id: Identifier[33,34] name="f"
            body: BlockStatement[36,38]
  body[1]: ForStatement[40,80]
    body: BlockStatement[47,80]
      body: IfStatement[48,79]
        test: Identifier[51,52] name="y"
        consequent: BlockStatement[53,69]
          body: FunctionDeclaration[54,68]
            id: Identifier[63,64] name="g"
            body: BlockStatement[66,68]
        alternate: BreakStatement[74,79]
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (x) break; else {
    function f() {}
  }
}
for (;;) {
  if (y) {
    function g() {}
  } else break;
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(x)break;else{function f(){}}}for(;;){if(y){function g(){}}else break}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;!x;){function f(){}}for(;y;){function g(){}}
```

## prints {"mode":"copy"}: code

```
for(;;){if(x)break;else{function f(){}}}for(;;){if(y){function g(){}}else break}
```
