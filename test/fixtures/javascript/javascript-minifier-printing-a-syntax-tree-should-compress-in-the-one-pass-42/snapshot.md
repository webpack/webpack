## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] num[24,25] ,[25,26] name[27,28] =[29,30] num[31,32] ,[32,33] name[34,35] =[36,37] null[38,42] ;[42,43] return[44,50] [[51,52] name[52,53] &&[54,56] num[57,58] ,[58,59] name[60,61] ||[62,64] num[65,66] ,[66,67] name[68,69] ??[70,72] num[73,74] ,[74,75] name[76,77] &&[78,80] name[81,82] ,[82,83] name[84,85] ||[86,88] num[89,90] ,[90,91] name[92,93] ??[94,96] num[97,98] ,[98,99] name[100,101] ?[102,103] num[104,105] :[106,107] num[108,109] ,[109,110] name[111,112] ?[113,114] num[115,116] :[117,118] num[119,120] ][120,121] }[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body: FunctionDeclaration[0,123]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,123]
      body[0]: VariableDeclaration[14,43] kind="const"
        declarations[0]: VariableDeclarator[20,25]
          id: Identifier[20,21] name="a"
          init: Literal[24,25] value=1 raw="1"
        declarations[1]: VariableDeclarator[27,32]
          id: Identifier[27,28] name="z"
          init: Literal[31,32] value=0 raw="0"
        declarations[2]: VariableDeclarator[34,42]
          id: Identifier[34,35] name="n"
          init: Literal[38,42] raw="null"
      body[1]: ReturnStatement[44,121]
        argument: ArrayExpression[51,121]
          elements[0]: LogicalExpression[52,58] operator="&&"
            left: Identifier[52,53] name="a"
            right: Literal[57,58] value=2 raw="2"
          elements[1]: LogicalExpression[60,66] operator="||"
            left: Identifier[60,61] name="a"
            right: Literal[65,66] value=2 raw="2"
          elements[2]: LogicalExpression[68,74] operator="??"
            left: Identifier[68,69] name="a"
            right: Literal[73,74] value=2 raw="2"
          elements[3]: LogicalExpression[76,82] operator="&&"
            left: Identifier[76,77] name="z"
            right: Identifier[81,82] name="a"
          elements[4]: LogicalExpression[84,90] operator="||"
            left: Identifier[84,85] name="z"
            right: Literal[89,90] value=3 raw="3"
          elements[5]: LogicalExpression[92,98] operator="??"
            left: Identifier[92,93] name="n"
            right: Literal[97,98] value=4 raw="4"
          elements[6]: ConditionalExpression[100,109]
            test: Identifier[100,101] name="a"
            consequent: Literal[104,105] value=5 raw="5"
            alternate: Literal[108,109] value=6 raw="6"
          elements[7]: ConditionalExpression[111,120]
            test: Identifier[111,112] name="z"
            consequent: Literal[115,116] value=7 raw="7"
            alternate: Literal[119,120] value=8 raw="8"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const a = 1, z = 0, n = null;
  return [a && 2, a || 2, a ?? 2, z && a, z || 3, n ?? 4, a ? 5 : 6, z ? 7 : 8];
}
```

## prints {"mode":"minify"}: code

```
function f(){const a=1,z=0,n=null;return[a&&2,a||2,a??2,z&&a,z||3,n??4,a?5:6,z?7:8]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[2,1,1,0,3,4,5,8]}
```

## prints {"mode":"copy"}: code

```
function f(){ const a = 1, z = 0, n = null; return [a && 2, a || 2, a ?? 2, z && a, z || 3, n ?? 4, a ? 5 : 6, z ? 7 : 8] }
```
