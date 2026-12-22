## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] name[21,22] ][22,23] }[23,24] function[24,32] name[33,34] ([34,35] name[35,36] )[36,37] {[37,38] if[38,40] ([40,41] name[41,42] )[42,43] return[43,49] name[50,51] ([51,52] {[52,53] name[53,54] :[54,55] num[55,56] ,[56,57] name[57,58] :[58,59] num[59,60] }[60,61] )[61,62] ;[62,63] else[63,67] return[68,74] name[75,76] ([76,77] {[77,78] name[78,79] :[79,80] num[80,81] ,[81,82] name[82,83] :[83,84] num[84,85] }[85,86] )[86,87] }[87,88] function[88,96] name[97,98] ([98,99] name[99,100] )[100,101] {[101,102] if[102,104] ([104,105] name[105,106] )[106,107] return[107,113] name[114,115] ([115,116] ...[116,119] [[119,120] num[120,121] ][121,122] )[122,123] ;[123,124] else[124,128] return[129,135] name[136,137] ([137,138] ...[138,141] [[141,142] num[142,143] ][143,144] )[144,145] }[145,146] name[146,147] ([147,148] name[148,149] ,[149,150] name[150,151] )[151,152] ;[152,153] end=153
```

## parses: tree

```
Program[0,153] sourceType="module"
  body[0]: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,24]
      body: ReturnStatement[14,23]
        argument: ArrayExpression[20,23]
          elements: Identifier[21,22] name="a"
  body[1]: FunctionDeclaration[24,88]
    id: Identifier[33,34] name="l"
    params: Identifier[35,36] name="x"
    body: BlockStatement[37,88]
      body: IfStatement[38,87]
        test: Identifier[41,42] name="x"
        consequent: ReturnStatement[43,63]
          argument: CallExpression[50,62]
            callee: Identifier[50,51] name="f"
            arguments: ObjectExpression[52,61]
              properties[0]: Property[53,56] kind="init"
                key: Identifier[53,54] name="a"
                value: Literal[55,56] value=1 raw="1"
              properties[1]: Property[57,60] kind="init"
                key: Identifier[57,58] name="b"
                value: Literal[59,60] value=2 raw="2"
        alternate: ReturnStatement[68,87]
          argument: CallExpression[75,87]
            callee: Identifier[75,76] name="f"
            arguments: ObjectExpression[77,86]
              properties[0]: Property[78,81] kind="init"
                key: Identifier[78,79] name="c"
                value: Literal[80,81] value=3 raw="3"
              properties[1]: Property[82,85] kind="init"
                key: Identifier[82,83] name="d"
                value: Literal[84,85] value=4 raw="4"
  body[2]: FunctionDeclaration[88,146]
    id: Identifier[97,98] name="s"
    params: Identifier[99,100] name="x"
    body: BlockStatement[101,146]
      body: IfStatement[102,145]
        test: Identifier[105,106] name="x"
        consequent: ReturnStatement[107,124]
          argument: CallExpression[114,123]
            callee: Identifier[114,115] name="f"
            arguments: SpreadElement[116,122]
              argument: ArrayExpression[119,122]
                elements: Literal[120,121] value=1 raw="1"
        alternate: ReturnStatement[129,145]
          argument: CallExpression[136,145]
            callee: Identifier[136,137] name="f"
            arguments: SpreadElement[138,144]
              argument: ArrayExpression[141,144]
                elements: Literal[142,143] value=2 raw="2"
  body[3]: ExpressionStatement[146,153]
    expression: CallExpression[146,152]
      callee: Identifier[146,147] name="g"
      arguments[0]: Identifier[148,149] name="l"
      arguments[1]: Identifier[150,151] name="s"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [a];
}
function l(x) {
  if (x) return f({ a: 1, b: 2 }); else return f({ c: 3, d: 4 });
}
function s(x) {
  if (x) return f(...[1]); else return f(...[2]);
}
g(l, s);
```

## prints {"mode":"minify"}: code

```
function f(a){return[a]}function l(x){if(x)return f({a:1,b:2});else return f({c:3,d:4})}function s(x){if(x)return f(...[1]);else return f(...[2])}g(l,s);
```

## prints {"mode":"copy"}: code

```
function f(a){return[a]}function l(x){if(x)return f({a:1,b:2});else return f({c:3,d:4})}function s(x){if(x)return f(...[1]);else return f(...[2])}g(l,s);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return[a]}function l(x){return f(x?{a:1,b:2}:{c:3,d:4})}function s(x){return f(x?1:2)}g(l,s);
```
