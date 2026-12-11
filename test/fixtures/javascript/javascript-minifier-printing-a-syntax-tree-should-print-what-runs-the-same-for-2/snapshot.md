## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] typeof[12,18] function[19,27] name[28,29] ([29,30] )[30,31] {[31,32] name[32,33] =[33,34] num[34,35] ;[35,36] return[36,42] name[43,44] }[44,45] ([45,46] )[46,47] ,[47,48] function[48,56] name[57,58] ([58,59] )[59,60] {[60,61] name[61,62] =[62,63] num[63,64] ;[64,65] return[65,71] typeof[72,78] name[79,80] }[80,81] ([81,82] )[82,83] )[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: ExpressionStatement[0,84]
    expression: CallExpression[0,84]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,47] prefix operator="typeof"
        argument: CallExpression[19,47]
          callee: FunctionExpression[19,45]
            id: Identifier[28,29] name="c"
            body: BlockStatement[31,45]
              body[0]: ExpressionStatement[32,36]
                expression: AssignmentExpression[32,35] operator="="
                  left: Identifier[32,33] name="c"
                  right: Literal[34,35] value=6 raw="6"
              body[1]: ReturnStatement[36,44]
                argument: Identifier[43,44] name="c"
      arguments[1]: CallExpression[48,83]
        callee: FunctionExpression[48,81]
          id: Identifier[57,58] name="c"
          body: BlockStatement[60,81]
            body[0]: ExpressionStatement[61,65]
              expression: AssignmentExpression[61,64] operator="="
                left: Identifier[61,62] name="c"
                right: Literal[63,64] value=6 raw="6"
            body[1]: ReturnStatement[65,80]
              argument: UnaryExpression[72,80] prefix operator="typeof"
                argument: Identifier[79,80] name="c"
```

## prints {"mode":"beautify"}: code

```
console.log(
  typeof function c() {
    c = 6;
    return c;
  }(),
  function c() {
    c = 6;
    return typeof c;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(typeof function c(){c=6;return c}(),function c(){c=6;return typeof c}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
console.log(typeof function c(){return c=6,c}(),function c(){return c=6,typeof c}());
```

## prints {"mode":"copy"}: code

```
console.log(typeof function c(){c=6;return c}(),function c(){c=6;return typeof c}())
```
