## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] num[24,25] ;[25,26] if[27,29] ([30,31] name[31,32] )[32,33] {[34,35] name[36,37] ([37,38] )[38,39] ;[39,40] name[41,42] ([42,43] )[43,44] }[45,46] else[47,51] name[52,53] ([53,54] )[54,55] ;[55,56] if[57,59] ([60,61] !/~[61,62] name[62,63] )[63,64] name[65,66] ([66,67] )[67,68] ;[68,69] else[70,74] {[75,76] name[77,78] ([78,79] )[79,80] ;[80,81] name[82,83] ([83,84] )[84,85] }[86,87] if[88,90] ([91,92] name[92,93] )[93,94] name[95,96] ([96,97] )[97,98] }[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: FunctionDeclaration[0,100]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,100]
      body[0]: VariableDeclaration[14,26] kind="const"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="t"
          init: Literal[24,25] value=1 raw="1"
      body[1]: IfStatement[27,56]
        test: Identifier[31,32] name="t"
        consequent: BlockStatement[34,46]
          body[0]: ExpressionStatement[36,40]
            expression: CallExpression[36,39]
              callee: Identifier[36,37] name="a"
          body[1]: ExpressionStatement[41,44]
            expression: CallExpression[41,44]
              callee: Identifier[41,42] name="b"
        alternate: ExpressionStatement[52,56]
          expression: CallExpression[52,55]
            callee: Identifier[52,53] name="c"
      body[2]: IfStatement[57,87]
        test: UnaryExpression[61,63] prefix operator="!"
          argument: Identifier[62,63] name="t"
        consequent: ExpressionStatement[65,69]
          expression: CallExpression[65,68]
            callee: Identifier[65,66] name="d"
        alternate: BlockStatement[75,87]
          body[0]: ExpressionStatement[77,81]
            expression: CallExpression[77,80]
              callee: Identifier[77,78] name="e"
          body[1]: ExpressionStatement[82,85]
            expression: CallExpression[82,85]
              callee: Identifier[82,83] name="g"
      body[3]: IfStatement[88,98]
        test: Identifier[92,93] name="t"
        consequent: ExpressionStatement[95,98]
          expression: CallExpression[95,98]
            callee: Identifier[95,96] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const t = 1;
  if (t) {
    a();
    b();
  } else c();
  if (!t) d(); else {
    e();
    g();
  }
  if (t) h();
}
```

## prints {"mode":"minify"}: code

```
function f(){const t=1;if(t){a();b()}else c();if(!t)d();else{e();g()}if(t)h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){a(),b(),e(),g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){ const t = 1; if (t) { a(); b() } else c(); if (!t) d(); else { e(); g() } if (t) h() }
```
