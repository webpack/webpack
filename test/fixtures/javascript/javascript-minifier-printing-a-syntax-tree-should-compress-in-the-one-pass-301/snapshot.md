## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] function[16,24] name[25,26] ([26,27] name[27,28] ,[28,29] name[29,30] )[30,31] {[31,32] name[32,33] .[33,34] name[34,38] ([38,39] this[39,43] )[43,44] ;[44,45] name[45,46] .[46,47] name[47,51] ([51,52] num[52,53] )[53,54] }[54,55] if[55,57] ([57,58] name[58,59] )[59,60] {[60,61] name[61,62] .[62,63] name[63,67] ([67,68] num[68,69] )[69,70] ;[70,71] name[71,72] ([72,73] name[73,74] ,[74,75] name[75,76] )[76,77] }[77,78] return[78,84] name[85,86] }[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: FunctionDeclaration[0,87]
    id: Identifier[9,10] name="k"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="p"
    body: BlockStatement[15,87]
      body[0]: FunctionDeclaration[16,55]
        id: Identifier[25,26] name="A"
        params[0]: Identifier[27,28] name="x"
        params[1]: Identifier[29,30] name="y"
        body: BlockStatement[31,55]
          body[0]: ExpressionStatement[32,45]
            expression: CallExpression[32,44]
              callee: MemberExpression[32,38]
                object: Identifier[32,33] name="x"
                property: Identifier[34,38] name="push"
              arguments: ThisExpression[39,43]
          body[1]: ExpressionStatement[45,54]
            expression: CallExpression[45,54]
              callee: MemberExpression[45,51]
                object: Identifier[45,46] name="x"
                property: Identifier[47,51] name="push"
              arguments: Literal[52,53] value=2 raw="2"
      body[1]: IfStatement[55,78]
        test: Identifier[58,59] name="p"
        consequent: BlockStatement[60,78]
          body[0]: ExpressionStatement[61,71]
            expression: CallExpression[61,70]
              callee: MemberExpression[61,67]
                object: Identifier[61,62] name="a"
                property: Identifier[63,67] name="push"
              arguments: Literal[68,69] value=3 raw="3"
          body[1]: ExpressionStatement[71,77]
            expression: CallExpression[71,77]
              callee: Identifier[71,72] name="A"
              arguments[0]: Identifier[73,74] name="a"
              arguments[1]: Identifier[75,76] name="p"
      body[2]: ReturnStatement[78,86]
        argument: Identifier[85,86] name="a"
```

## prints {"mode":"beautify"}: code

```
function k(a, p) {
  function A(x, y) {
    x.push(this);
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
function k(a,p){function A(x,y){x.push(this);x.push(2)}if(p){a.push(3);A(a,p)}return a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function k(p,u){if(u)p.push(3),function(p){p.push(this),p.push(2)}(p);return p}
```

## prints {"mode":"copy"}: code

```
function k(a,p){function A(x,y){x.push(this);x.push(2)}if(p){a.push(3);A(a,p)}return a}
```
