## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] =[13,14] num[15,16] ;[16,17] name[18,19] ?[20,21] num[22,23] :[24,25] function[26,34] ([35,36] )[36,37] {[38,39] }[39,40] error[42,45]:malformed-reg-exp-flags end=42
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,16]
      id: Identifier[11,12] name="x"
      init: Literal[15,16] value=2 raw="2"
  body[1]: ExpressionStatement[18,46]
    expression: ConditionalExpression[18,45]
      test: Identifier[18,19] name="c"
      consequent: Literal[22,23] value=1 raw="1"
      alternate: BinaryExpression[26,45] operator="/"
        left: BinaryExpression[26,43] operator="/"
          left: FunctionExpression[26,40]
            body: BlockStatement[38,40]
          right: Identifier[42,43] name="x"
        right: Literal[44,45] value=1 raw="1"
  body[2]: ExpressionStatement[47,69]
    expression: ConditionalExpression[47,68]
      test: Identifier[47,48] name="c"
      consequent: Literal[51,52] value=1 raw="1"
      alternate: BinaryExpression[55,68] operator="/"
        left: BinaryExpression[55,66] operator="/"
          left: ClassExpression[55,63]
            body: ClassBody[61,63]
          right: Identifier[65,66] name="x"
        right: Literal[67,68] value=1 raw="1"
  body[3]: FunctionDeclaration[70,144] async
    id: Identifier[85,86] name="f"
    body: BlockStatement[89,144]
      body[0]: ExpressionStatement[92,119]
        expression: BinaryExpression[92,118] operator="/"
          left: BinaryExpression[92,116] operator="/"
            left: AwaitExpression[92,112]
              argument: FunctionExpression[98,112]
                body: BlockStatement[110,112]
            right: Identifier[115,116] name="x"
          right: Literal[117,118] value=1 raw="1"
      body[1]: ExpressionStatement[121,142]
        expression: BinaryExpression[121,141] operator="/"
          left: BinaryExpression[121,139] operator="/"
            left: AwaitExpression[121,135]
              argument: ClassExpression[127,135]
                body: ClassBody[133,135]
            right: Identifier[138,139] name="x"
          right: Literal[140,141] value=1 raw="1"
  body[4]: FunctionDeclaration[145,214] generator
    id: Identifier[155,156] name="g"
    body: BlockStatement[159,214]
      body[0]: ExpressionStatement[162,189]
        expression: YieldExpression[162,188]
          argument: BinaryExpression[168,188] operator="/"
            left: BinaryExpression[168,186] operator="/"
              left: FunctionExpression[168,182]
                body: BlockStatement[180,182]
              right: Identifier[185,186] name="x"
            right: Literal[187,188] value=1 raw="1"
      body[1]: ExpressionStatement[191,212]
        expression: YieldExpression[191,211]
          argument: BinaryExpression[197,211] operator="/"
            left: BinaryExpression[197,209] operator="/"
              left: ClassExpression[197,205]
                body: ClassBody[203,205]
              right: Identifier[208,209] name="x"
            right: Literal[210,211] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var c = 1, x = 2;
c ? 1 : function () {} / x / 1;
c ? 1 : class {} / x / 1;
async function f() {
  await (function () {}) / x / 1;
  await (class {}) / x / 1;
}
function* g() {
  yield function () {} / x / 1;
  yield class {} / x / 1;
}
```

## prints {"mode":"minify"}: code

```
var c=1,x=2;c?1:function(){}/x/1;c?1:class{}/x/1;async function f(){await(function(){})/x/1;await(class{})/x/1}function*g(){yield function(){}/x/1;yield class{}/x/1}
```

## prints {"mode":"copy"}: code

```
var c = 1, x = 2;
c ? 1 : function () {}
/x/1;
c ? 1 : class {}
/x/1;
async function f() {
	await function () {}
	/x/1;
	await class {}
	/x/1;
}
function* g() {
	yield function () {}
	/x/1;
	yield class {}
	/x/1;
}

```
