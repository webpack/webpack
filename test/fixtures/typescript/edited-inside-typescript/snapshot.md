## blanks: errors

```
error[0,9]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,99] sourceType="module"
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
  body[2]: ExpressionStatement[75,98]
    expression: CallExpression[75,97]
      callee: Identifier[75,76] name="f"
      arguments[0]: BinaryExpression[78,83] operator="<"
        left: Identifier[78,79] name="a"
        right: Identifier[82,83] name="b"
      arguments[1]: BinaryExpression[86,96] operator=">"
        left: Identifier[86,87] name="c"
        right: SequenceExpression[91,95]
          expressions[0]: Identifier[91,92] name="d"
          expressions[1]: Identifier[94,95] name="e"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace N {
  const x = 1;
}
class A {
  constructor(private a = 1) {}
}
f((a < b), c > (d, e));
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace N{const x=1}class A{constructor(private a=1){}}f((a<b),c>(d,e));
```
