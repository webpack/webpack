## blanks: errors

```
error[0,9]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,120] sourceType="module"
  body[0]: TSModuleDeclaration[0,30] kind="namespace"
    id: Identifier[10,11] name="N"
    body: TSModuleBlock[12,30]
      body: VariableDeclaration[16,28] kind="const"
        declarations: VariableDeclarator[22,27]
          id: Identifier[22,23] name="x"
          init: Literal[26,27] value=1 raw="1"
  body[1]: ClassDeclaration[31,74]
    id: Identifier[37,38] name="A"
    body: ClassBody[39,74]
      body: MethodDefinition[43,72] kind="constructor"
        key: Identifier[43,54] name="constructor"
        value: FunctionExpression[54,72]
          params: TSParameterProperty[55,68] accessibility="private"
            parameter: AssignmentPattern[63,68]
              left: Identifier[63,64] name="a"
              right: Literal[67,68] value=1 raw="1"
          body: BlockStatement[70,72]
  body[2]: ExpressionStatement[75,94]
    expression: CallExpression[75,93]
      callee: Identifier[75,76] name="f"
      arguments[0]: BinaryExpression[78,83] operator="<"
        left: Identifier[78,79] name="a"
        right: Identifier[82,83] name="b"
      arguments[1]: Identifier[86,92] name="edited"
  body[3]: ExpressionStatement[95,119]
    expression: CallExpression[95,118]
      callee: Identifier[95,96] name="f"
      arguments[0]: LogicalExpression[97,109] operator="||"
        left: Identifier[97,98] name="x"
        right: BinaryExpression[103,108] operator="<"
          left: Identifier[103,104] name="a"
          right: Identifier[107,108] name="b"
      arguments[1]: Identifier[111,117] name="edited"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace N {
  const x = 1;
}
class A {
  constructor(private a = 1) {}
}
f(a < b, edited);
f(x || a < b, edited);
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace N{const x=1}class A{constructor(private a=1){}}f(a<b,edited);f(x||a<b,edited);
```
