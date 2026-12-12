## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ([15,16] )[16,17] &&[17,19] num[19,20] ?[20,21] name[21,22] =[22,23] num[23,24] :[24,25] name[25,26] =[26,27] num[27,28] ;[28,29] return[29,35] name[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,38]
      body[0]: ExpressionStatement[14,29]
        expression: ConditionalExpression[14,28]
          test: LogicalExpression[14,20] operator="&&"
            left: CallExpression[14,17]
              callee: Identifier[14,15] name="x"
            right: Literal[19,20] value=0 raw="0"
          consequent: AssignmentExpression[21,24] operator="="
            left: Identifier[21,22] name="a"
            right: Literal[23,24] value=1 raw="1"
          alternate: AssignmentExpression[25,28] operator="="
            left: Identifier[25,26] name="a"
            right: Literal[27,28] value=2 raw="2"
      body[1]: ReturnStatement[29,37]
        argument: Identifier[36,37] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  x() && 0 ? a = 1 : a = 2;
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(a){x()&&0?a=1:a=2;return a}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
function f(a){return a=x()&&0?1:2,a}
```

## prints {"mode":"copy"}: code

```
function f(a){x()&&0?a=1:a=2;return a}
```
