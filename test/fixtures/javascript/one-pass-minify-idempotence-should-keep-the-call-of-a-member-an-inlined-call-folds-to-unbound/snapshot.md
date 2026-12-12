## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] :[8,9] function[9,17] ([17,18] )[18,19] {[19,20] return[20,26] this[27,31] ==/!=/===/!==[31,34] name[34,35] }[35,36] }[36,37] ,[37,38] name[38,39] =[39,40] {[40,41] name[41,42] :[42,43] function[43,51] ([51,52] )[52,53] {[53,54] return[54,60] num[61,62] }[62,63] }[63,64] ;[64,65] name[65,72] .[72,73] name[73,76] ([76,77] ([77,78] name[78,79] =>[79,81] !/~[81,82] name[82,83] ?[83,84] name[84,85] .[85,86] name[86,87] :[87,88] name[88,89] .[89,90] name[90,91] )[91,92] ([92,93] num[93,94] )[94,95] ([95,96] )[96,97] )[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: VariableDeclaration[0,65] kind="var"
    declarations[0]: VariableDeclarator[4,37]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[6,37]
        properties: Property[7,36] kind="init"
          key: Identifier[7,8] name="b"
          value: FunctionExpression[9,36]
            body: BlockStatement[19,36]
              body: ReturnStatement[20,35]
                argument: BinaryExpression[27,35] operator="==="
                  left: ThisExpression[27,31]
                  right: Identifier[34,35] name="a"
    declarations[1]: VariableDeclarator[38,64]
      id: Identifier[38,39] name="c"
      init: ObjectExpression[40,64]
        properties: Property[41,63] kind="init"
          key: Identifier[41,42] name="d"
          value: FunctionExpression[43,63]
            body: BlockStatement[53,63]
              body: ReturnStatement[54,62]
                argument: Literal[61,62] value=1 raw="1"
  body[1]: ExpressionStatement[65,98]
    expression: CallExpression[65,98]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: CallExpression[77,97]
        callee: CallExpression[77,95]
          callee: ArrowFunctionExpression[78,91] expression
            params: Identifier[78,79] name="x"
            body: ConditionalExpression[81,91]
              test: UnaryExpression[81,83] prefix operator="!"
                argument: Identifier[82,83] name="x"
              consequent: MemberExpression[84,87]
                object: Identifier[84,85] name="a"
                property: Identifier[86,87] name="b"
              alternate: MemberExpression[88,91]
                object: Identifier[88,89] name="c"
                property: Identifier[90,91] name="d"
          arguments: Literal[93,94] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var a =
  {
    b: function() {
      return this === a;
    }
  },
c =
  {
    d: function() {
      return 1;
    }
  };
console.log((x => !x ? a.b : c.d)(0)());
```

## prints {"mode":"minify"}: code

```
var a={b:function(){return this===a}},c={d:function(){return 1}};console.log((x=>!x?a.b:c.d)(0)());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a={b:function(){return this===a}},c={d:function(){return 1}};console.log((0,a.b)());
```

## prints {"mode":"copy"}: code

```
var a={b:function(){return this===a}},c={d:function(){return 1}};console.log((x=>!x?a.b:c.d)(0)())
```
