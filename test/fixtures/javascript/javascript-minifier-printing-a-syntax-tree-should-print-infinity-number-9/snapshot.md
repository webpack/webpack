## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] name[25,26] ?[27,28] true[29,33] :[34,35] false[36,41] }[41,42] name[42,49] .[49,50] name[50,53] ([53,54] name[54,55] ([55,56] num[56,57] ,[57,58] num[58,59] ,[59,60] num[60,61] )[61,62] ,[62,63] name[63,64] ([64,65] num[65,66] ,[66,67] string[67,69|68,68]="" ,[69,70] null[70,74] )[74,75] ,[75,76] name[76,77] ([77,78] string[78,81|79,80]="1" ,[81,82] [[82,83] ][83,84] ,[84,85] {[85,86] }[86,87] )[87,88] )[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    params[2]: Identifier[15,16] name="d"
    body: BlockStatement[17,42]
      body: ReturnStatement[18,41]
        argument: ConditionalExpression[25,41]
          test: Identifier[25,26] name="b"
          consequent: Literal[29,33] value=true raw="true"
          alternate: Literal[36,41] value=false raw="false"
  body[1]: ExpressionStatement[42,89]
    expression: CallExpression[42,89]
      callee: MemberExpression[42,53]
        object: Identifier[42,49] name="console"
        property: Identifier[50,53] name="log"
      arguments[0]: CallExpression[54,62]
        callee: Identifier[54,55] name="f"
        arguments[0]: Literal[56,57] value=1 raw="1"
        arguments[1]: Literal[58,59] value=2 raw="2"
        arguments[2]: Literal[60,61] value=3 raw="3"
      arguments[1]: CallExpression[63,75]
        callee: Identifier[63,64] name="f"
        arguments[0]: Literal[65,66] value=0 raw="0"
        arguments[1]: Literal[67,69] raw="''"
        arguments[2]: Literal[70,74] raw="null"
      arguments[2]: CallExpression[76,88]
        callee: Identifier[76,77] name="f"
        arguments[0]: Literal[78,81] value="1" raw="'1'"
        arguments[1]: ArrayExpression[82,84]
        arguments[2]: ObjectExpression[85,87]
```

## prints {"mode":"beautify"}: code

```
function f(b, c, d) {
  return b ? true : false;
}
console.log(f(1, 2, 3), f(0, "", null), f("1", [], {}));
```

## prints {"mode":"minify"}: code

```
function f(b,c,d){return b?true:false}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(f,l,n){return!!f}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0,!1,!0);
```

## prints {"mode":"copy"}: code

```
function f(b,c,d){return b ? true : false}console.log(f(1,2,3),f(0,'',null),f('1',[],{}))
```
