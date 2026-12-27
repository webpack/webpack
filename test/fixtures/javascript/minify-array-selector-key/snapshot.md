## tokenizes: tokens

```
var[0,3] name[4,13] =[14,15] {[16,17] name[18,22] :[22,23] name[24,30] =>[31,33] name[34,40] [[40,41] num[41,42] ][42,43] }[44,45] ;[45,46] var[47,50] name[51,55] =[56,57] name[58,67] ;[67,68] name[69,76] .[76,77] name[77,80] ([80,81] name[81,85] .[85,86] name[86,90] ([90,91] [[91,92] num[92,94] ,[94,95] num[96,97] ][97,98] )[98,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="var"
    declarations: VariableDeclarator[4,45]
      id: Identifier[4,13] name="utilities"
      init: ObjectExpression[16,45]
        properties: Property[18,43] kind="init"
          key: Identifier[18,22] name="pick"
          value: ArrowFunctionExpression[24,43] expression
            params: Identifier[24,30] name="values"
            body: MemberExpression[34,43] computed
              object: Identifier[34,40] name="values"
              property: Literal[41,42] value=0 raw="0"
  body[1]: VariableDeclaration[47,68] kind="var"
    declarations: VariableDeclarator[51,67]
      id: Identifier[51,55] name="pick"
      init: Identifier[58,67] name="utilities"
  body[2]: ExpressionStatement[69,101]
    expression: CallExpression[69,100]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments: CallExpression[81,99]
        callee: MemberExpression[81,90]
          object: Identifier[81,85] name="pick"
          property: Identifier[86,90] name="pick"
        arguments: ArrayExpression[91,98]
          elements[0]: Literal[92,94] value=42 raw="42"
          elements[1]: Literal[96,97] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
var utilities = { pick: (values) => values[0] };
var pick = utilities;
console.log(pick.pick([42, 7]));
```

## prints {"mode":"minify"}: code

```
var utilities={pick:values=>values[0]};var pick=utilities;console.log(pick.pick([42,7]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
console.log(42);
```

## prints {"mode":"copy"}: code

```
var utilities = { pick: values => values[0] };
var pick = utilities;
console.log(pick.pick([42, 7]));

```
