## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] name[10,17] .[17,18] name[18,21] ([21,22] num[22,23] ||[24,26] ([27,28] [[28,29] name[29,30] ][30,31] =[32,33] [[34,35] num[35,36] ][36,37] )[37,38] ,[38,39] name[40,41] ,[41,42] num[43,44] &&[45,47] ([48,49] {[49,50] name[50,51] }[51,52] =[53,54] {[55,56] name[56,57] :[57,58] num[58,59] }[59,60] )[60,61] ,[61,62] name[63,64] )[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[7,8]
      id: Identifier[7,8] name="b"
  body[1]: ExpressionStatement[10,65]
    expression: CallExpression[10,65]
      callee: MemberExpression[10,21]
        object: Identifier[10,17] name="console"
        property: Identifier[18,21] name="log"
      arguments[0]: LogicalExpression[22,38] operator="||"
        left: Literal[22,23] value=0 raw="0"
        right: AssignmentExpression[28,37] operator="="
          left: ArrayPattern[28,31]
            elements: Identifier[29,30] name="a"
          right: ArrayExpression[34,37]
            elements: Literal[35,36] value=1 raw="1"
      arguments[1]: Identifier[40,41] name="a"
      arguments[2]: LogicalExpression[43,61] operator="&&"
        left: Literal[43,44] value=1 raw="1"
        right: AssignmentExpression[49,60] operator="="
          left: ObjectPattern[49,52]
            properties: Property[50,51] shorthand kind="init"
              key: Identifier[50,51] name="b"
              value: Identifier[50,51] name="b"
          right: ObjectExpression[55,60]
            properties: Property[56,59] kind="init"
              key: Identifier[56,57] name="b"
              value: Literal[58,59] value=2 raw="2"
      arguments[3]: Identifier[63,64] name="b"
```

## prints {"mode":"beautify"}: code

```
var a, b;
console.log(0 || ([a] = [1]), a, 1 && ({ b } = { b: 2 }), b);
```

## prints {"mode":"minify"}: code

```
var a,b;console.log(0||([a]=[1]),a,1&&({b}={b:2}),b);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a,b;console.log([a]=[1],a,({b}={b:2}),b);
```

## prints {"mode":"copy"}: code

```
var a, b; console.log(0 || ([a] = [1]), a, 1 && ({b} = {b:2}), b)
```
