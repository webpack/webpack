## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] num[16,17] )[17,18] {[18,19] var[19,22] name[23,24] =[24,25] num[25,26] }[26,27] else[27,31] {[31,32] var[32,35] name[36,37] =[37,38] num[38,39] }[39,40] return[40,46] [[46,47] name[47,48] ,[48,49] name[49,50] ][50,51] }[51,52] function[52,60] name[61,62] ([62,63] )[63,64] {[64,65] if[65,67] ([67,68] num[68,69] )[69,70] name[70,71] ([71,72] )[72,73] ;[73,74] else[74,78] {[78,79] var[79,82] name[83,84] =[84,85] name[85,86] ([86,87] )[87,88] ,[88,89] [[89,90] name[90,91] ,[91,92] {[92,93] name[93,94] :[94,95] name[95,96] =[96,97] num[97,98] }[98,99] ][99,100] =[100,101] [[101,102] num[102,103] ][103,104] }[104,105] return[105,111] [[111,112] name[112,113] ,[113,114] name[114,115] ,[115,116] name[116,117] ][117,118] }[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body[0]: IfStatement[13,40]
        test: Literal[16,17] value=0 raw="0"
        consequent: BlockStatement[18,27]
          body: VariableDeclaration[19,26] kind="var"
            declarations: VariableDeclarator[23,26]
              id: Identifier[23,24] name="a"
              init: Literal[25,26] value=1 raw="1"
        alternate: BlockStatement[31,40]
          body: VariableDeclaration[32,39] kind="var"
            declarations: VariableDeclarator[36,39]
              id: Identifier[36,37] name="b"
              init: Literal[38,39] value=2 raw="2"
      body[1]: ReturnStatement[40,51]
        argument: ArrayExpression[46,51]
          elements[0]: Identifier[47,48] name="a"
          elements[1]: Identifier[49,50] name="b"
  body[1]: FunctionDeclaration[52,119]
    id: Identifier[61,62] name="g"
    body: BlockStatement[64,119]
      body[0]: IfStatement[65,105]
        test: Literal[68,69] value=1 raw="1"
        consequent: ExpressionStatement[70,74]
          expression: CallExpression[70,73]
            callee: Identifier[70,71] name="h"
        alternate: BlockStatement[78,105]
          body: VariableDeclaration[79,104] kind="var"
            declarations[0]: VariableDeclarator[83,88]
              id: Identifier[83,84] name="c"
              init: CallExpression[85,88]
                callee: Identifier[85,86] name="h"
            declarations[1]: VariableDeclarator[89,104]
              id: ArrayPattern[89,100]
                elements[0]: Identifier[90,91] name="d"
                elements[1]: ObjectPattern[92,99]
                  properties: Property[93,98] kind="init"
                    key: Identifier[93,94] name="e"
                    value: AssignmentPattern[95,98]
                      left: Identifier[95,96] name="k"
                      right: Literal[97,98] value=1 raw="1"
              init: ArrayExpression[101,104]
                elements: Literal[102,103] value=2 raw="2"
      body[1]: ReturnStatement[105,118]
        argument: ArrayExpression[111,118]
          elements[0]: Identifier[112,113] name="c"
          elements[1]: Identifier[114,115] name="d"
          elements[2]: Identifier[116,117] name="k"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (0) {
    var a = 1;
  } else {
    var b = 2;
  }
  return [a, b];
}
function g() {
  if (1) h(); else {
    var c = h(), [d, { e: k = 1 }] = [2];
  }
  return [c, d, k];
}
```

## prints {"mode":"minify"}: code

```
function f(){if(0){var a=1}else{var b=2}return[a,b]}function g(){if(1)h();else{var c=h(),[d,{e:k=1}]=[2]}return[c,d,k]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var e=2;return[void 0,e]}function g(){h();return[void 0,void 0,void 0]}
```

## prints {"mode":"copy"}: code

```
function f(){if(0){var a=1}else{var b=2}return[a,b]}function g(){if(1)h();else{var c=h(),[d,{e:k=1}]=[2]}return[c,d,k]}
```
