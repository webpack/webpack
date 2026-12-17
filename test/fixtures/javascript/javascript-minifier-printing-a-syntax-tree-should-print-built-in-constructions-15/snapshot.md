## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] ...[10,13] name[13,14] )[14,15] {[15,16] }[16,17] )[17,18] ([18,19] )[19,20] ;[20,21] ([21,22] ([22,23] ...[23,26] name[26,27] )[27,28] =>[28,30] {[30,31] }[31,32] )[32,33] ([33,34] )[34,35] ;[35,36] ([36,37] function[37,45] ([45,46] name[46,47] ,[47,48] ...[48,51] name[51,52] )[52,53] {[53,54] }[54,55] )[55,56] ([56,57] name[57,58] ([58,59] )[59,60] ,[60,61] ...[61,64] name[64,65] )[65,66] ;[66,67] name[67,68] =[68,69] num[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: FunctionExpression[1,17]
        params: RestElement[10,14]
          argument: Identifier[13,14] name="a"
        body: BlockStatement[15,17]
  body[1]: ExpressionStatement[21,36]
    expression: CallExpression[21,35]
      callee: ArrowFunctionExpression[22,32]
        params: RestElement[23,27]
          argument: Identifier[26,27] name="a"
        body: BlockStatement[30,32]
  body[2]: ExpressionStatement[36,67]
    expression: CallExpression[36,66]
      callee: FunctionExpression[37,55]
        params[0]: Identifier[46,47] name="b"
        params[1]: RestElement[48,52]
          argument: Identifier[51,52] name="a"
        body: BlockStatement[53,55]
      arguments[0]: CallExpression[57,60]
        callee: Identifier[57,58] name="f"
      arguments[1]: SpreadElement[61,65]
        argument: Identifier[64,65] name="c"
  body[3]: ExpressionStatement[67,70]
    expression: AssignmentExpression[67,70] operator="="
      left: Identifier[67,68] name="x"
      right: Literal[69,70] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(function (...a) {})();
((...a) => {})();
(function (b, ...a) {})(f(), ...c);
x = 1;
```

## prints {"mode":"minify"}: code

```
(function(...a){})();((...a)=>{})();(function(b,...a){})(f(),...c);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
[f(),...c],x=1;
```

## prints {"mode":"copy"}: code

```
(function(...a){})();((...a)=>{})();(function(b,...a){})(f(),...c);x=1
```
