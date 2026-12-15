## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] function[16,24] name[25,26] ([26,27] name[27,28] ,[28,29] name[29,30] )[30,31] {[31,32] name[32,33] .[33,34] name[34,38] ([38,39] num[39,40] )[40,41] ;[41,42] name[42,43] .[43,44] name[44,48] ([48,49] num[49,50] )[50,51] }[51,52] if[52,54] ([54,55] name[55,56] )[56,57] {[57,58] name[58,59] .[59,60] name[60,64] ([64,65] num[65,66] )[66,67] ;[67,68] name[68,69] ([69,70] name[70,71] ,[71,72] name[72,73] )[73,74] }[74,75] return[75,81] name[82,83] }[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: FunctionDeclaration[0,84]
    id: Identifier[9,10] name="k"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="p"
    body: BlockStatement[15,84]
      body[0]: FunctionDeclaration[16,52]
        id: Identifier[25,26] name="A"
        params[0]: Identifier[27,28] name="x"
        params[1]: Identifier[29,30] name="y"
        body: BlockStatement[31,52]
          body[0]: ExpressionStatement[32,42]
            expression: CallExpression[32,41]
              callee: MemberExpression[32,38]
                object: Identifier[32,33] name="x"
                property: Identifier[34,38] name="push"
              arguments: Literal[39,40] value=1 raw="1"
          body[1]: ExpressionStatement[42,51]
            expression: CallExpression[42,51]
              callee: MemberExpression[42,48]
                object: Identifier[42,43] name="x"
                property: Identifier[44,48] name="push"
              arguments: Literal[49,50] value=2 raw="2"
      body[1]: IfStatement[52,75]
        test: Identifier[55,56] name="p"
        consequent: BlockStatement[57,75]
          body[0]: ExpressionStatement[58,68]
            expression: CallExpression[58,67]
              callee: MemberExpression[58,64]
                object: Identifier[58,59] name="a"
                property: Identifier[60,64] name="push"
              arguments: Literal[65,66] value=3 raw="3"
          body[1]: ExpressionStatement[68,74]
            expression: CallExpression[68,74]
              callee: Identifier[68,69] name="A"
              arguments[0]: Identifier[70,71] name="a"
              arguments[1]: Identifier[72,73] name="p"
      body[2]: ReturnStatement[75,83]
        argument: Identifier[82,83] name="a"
```

## prints {"mode":"beautify"}: code

```
function k(a, p) {
  function A(x, y) {
    x.push(1);
    x.push(2);
  }
  if (p) {
    a.push(3);
    A(a, p);
  }
  return a;
}
```

## prints {"mode":"minify"}: code

```
function k(a,p){function A(x,y){x.push(1);x.push(2)}if(p){a.push(3);A(a,p)}return a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function k(p,u){if(u)p.push(3),p.push(1),p.push(2);return p}
```

## prints {"mode":"copy"}: code

```
function k(a,p){function A(x,y){x.push(1);x.push(2)}if(p){a.push(3);A(a,p)}return a}
```
