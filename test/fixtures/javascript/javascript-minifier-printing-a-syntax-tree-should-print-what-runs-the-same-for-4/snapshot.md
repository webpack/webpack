## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] delete[12,18] name[19,28] ,[28,29] delete[29,35] void[36,40] num[41,42] ,[42,43] delete[43,49] name[50,58] ,[58,59] delete[59,65] name[66,69] )[69,70] ;[70,71] var[71,74] name[75,76] =[76,77] num[77,78] ;[78,79] name[79,86] .[86,87] name[87,90] ([90,91] delete[91,97] name[98,99] )[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="script"
  body[0]: ExpressionStatement[0,71]
    expression: CallExpression[0,70]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,28] prefix operator="delete"
        argument: Identifier[19,28] name="undefined"
      arguments[1]: UnaryExpression[29,42] prefix operator="delete"
        argument: UnaryExpression[36,42] prefix operator="void"
          argument: Literal[41,42] value=0 raw="0"
      arguments[2]: UnaryExpression[43,58] prefix operator="delete"
        argument: Identifier[50,58] name="Infinity"
      arguments[3]: UnaryExpression[59,69] prefix operator="delete"
        argument: Identifier[66,69] name="NaN"
  body[1]: VariableDeclaration[71,79] kind="var"
    declarations: VariableDeclarator[75,78]
      id: Identifier[75,76] name="x"
      init: Literal[77,78] value=1 raw="1"
  body[2]: ExpressionStatement[79,100]
    expression: CallExpression[79,100]
      callee: MemberExpression[79,90]
        object: Identifier[79,86] name="console"
        property: Identifier[87,90] name="log"
      arguments: UnaryExpression[91,99] prefix operator="delete"
        argument: Identifier[98,99] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:12)
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
console.log(!1,!0,!1,!1);var x=1;console.log(delete x);
```
