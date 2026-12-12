## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] num[20,21] ;[21,22] if[22,24] ([24,25] name[25,26] )[26,27] comment[27,32|29,30|27,29]/* return[32,38] name[39,40] ;[40,41] return[41,47] name[48,49] }[49,50] function[50,58] name[59,60] ([60,61] )[61,62] {[62,63] throw[63,68] num[69,70] ;[70,71] if[71,73] ([73,74] name[74,75] )[75,76] comment[76,81|78,79|76,78]/* throw[81,86] name[87,88] ;[88,89] throw[89,94] name[95,96] }[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body[0]: ReturnStatement[13,22]
        argument: Literal[20,21] value=1 raw="1"
      body[1]: IfStatement[22,41]
        test: Identifier[25,26] name="d"
        consequent: ReturnStatement[32,41]
          argument: Identifier[39,40] name="e"
      body[2]: ReturnStatement[41,49]
        argument: Identifier[48,49] name="g"
  body[1]: FunctionDeclaration[50,97]
    id: Identifier[59,60] name="h"
    body: BlockStatement[62,97]
      body[0]: ThrowStatement[63,71]
        argument: Literal[69,70] value=1 raw="1"
      body[1]: IfStatement[71,89]
        test: Identifier[74,75] name="d"
        consequent: ThrowStatement[81,89]
          argument: Identifier[87,88] name="e"
      body[2]: ThrowStatement[89,96]
        argument: Identifier[95,96] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return 1;
  if (d) return e;
  return g;
}
function h() {
  throw 1;
  if (d) throw e;
  throw g;
}
```

## prints {"mode":"minify"}: code

```
function f(){return 1;if(d)return e;return g}function h(){throw 1;if(d)throw e;throw g}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
function f(){return 1;if(d)/*j*/return e}function h(){throw 1;if(d)/*j*/throw e}
```

## prints {"mode":"copy"}: code

```
function f(){return 1;if(d)/*j*/return e;return g}function h(){throw 1;if(d)/*j*/throw e;throw g}
```
