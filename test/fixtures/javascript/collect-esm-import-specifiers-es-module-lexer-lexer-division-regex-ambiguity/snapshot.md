## tokenizes: tokens

```
error[8,14]:invalid-regular-expression end=8
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: ExpressionStatement[7,15]
    expression: Literal[7,14] raw="/as)df/"
  body[1]: ExpressionStatement[16,20]
    expression: CallExpression[16,19]
      callee: Identifier[16,17] name="x"
  body[2]: ExpressionStatement[27,33]
    expression: BinaryExpression[27,32] operator="/"
      left: Identifier[27,28] name="a"
      right: Literal[31,32] value=2 raw="2"
  body[3]: ExpressionStatement[34,41]
    expression: Literal[34,41] value="  /  " raw="'  /  '"
  body[4]: WhileStatement[48,76]
    test: Literal[55,59] value=true raw="true"
    body: ExpressionStatement[69,76]
      expression: Literal[69,76] raw="/test'/"
  body[5]: ExpressionStatement[83,90]
    expression: BinaryExpression[83,90] operator="-"
      left: Identifier[83,84] name="x"
      right: Literal[85,90] raw="/a'/g"
  body[6]: TryStatement[97,119]
    block: BlockStatement[101,103]
    finalizer: BlockStatement[117,119]
  body[7]: ExpressionStatement[119,135]
    expression: CallExpression[119,134]
      callee: Literal[119,124] raw="/a'/g"
      arguments: Identifier[132,133] name="x"
  body[8]: BlockStatement[135,140]
    body: ExpressionStatement[136,139]
      expression: CallExpression[136,139]
        callee: Identifier[136,137] name="f"
  body[9]: ExpressionStatement[140,165]
    expression: Literal[140,157] raw="/d'export { b }/g"
  body[10]: BlockStatement[165,167]
  body[11]: ExpressionStatement[167,173]
    expression: Literal[167,172] raw="/e'/g"
  body[12]: BlockStatement[180,182]
  body[13]: ExpressionStatement[182,187]
    expression: Literal[182,187] raw="/f'/g"
  body[14]: ExpressionStatement[194,206]
    expression: BinaryExpression[194,205] operator="/"
      left: BinaryExpression[194,201] operator="/"
        left: Identifier[194,195] name="a"
        right: Literal[198,201] value="b" raw="'b'"
      right: Identifier[204,205] name="c"
  body[15]: ExpressionStatement[213,225]
    expression: BinaryExpression[213,224] operator="-"
      left: Literal[213,217] raw="/a'/"
      right: Literal[220,224] raw="/b'/"
  body[16]: ExpressionStatement[232,264]
    expression: BinaryExpression[232,264] operator="-"
      left: BinaryExpression[232,258] operator="-"
        left: BinaryExpression[232,238] operator="/"
          left: UnaryExpression[232,235] prefix operator="+"
            argument: ObjectExpression[233,235]
          right: Identifier[237,238] name="g"
        right: BinaryExpression[240,258] operator="/"
          left: CallExpression[240,256]
            callee: Literal[240,244] value="/g" raw="'/g'"
            arguments: Literal[252,255] value="a" raw="'a'"
          right: Identifier[257,258] name="h"
      right: Literal[260,264] value="/g" raw="'/g'"
  body[17]: IfStatement[271,295]
    test: Literal[285,288] value="a" raw="'a'"
    consequent: ExpressionStatement[289,295]
      expression: Literal[289,294] raw="/i'/g"
  body[18]: ExpressionStatement[302,319]
    expression: BinaryExpression[302,318] operator="/"
      left: Literal[302,308] raw="/asdf/"
      right: Literal[311,318] raw="/as'df/"
  body[19]: ExpressionStatement[331,351]
    expression: AssignmentExpression[331,350] operator="="
      left: Identifier[331,332] name="p"
      right: TemplateLiteral[335,350]
        quasis[0]: TemplateElement[336,336] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[349,349] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[338,348] operator="+"
          left: Literal[338,344] raw="/test/"
          right: Literal[347,348] value=5 raw="5"
  body[20]: ExpressionStatement[358,370]
    expression: BinaryExpression[358,369] operator="/"
      left: Literal[358,365] raw="/regex/"
      right: Identifier[368,369] name="x"
  body[21]: FunctionDeclaration[377,429]
    id: Identifier[386,387] name="m"
    body: BlockStatement[390,429]
      body: ReturnStatement[400,421]
        argument: Literal[416,420] raw="/ 5/"
  body[22]: ExportNamedDeclaration[436,449]
    specifiers: ExportSpecifier[445,446]
      local: Identifier[445,446] name="a"
      exported: Identifier[445,446] name="a"
```

## parses: errors

```
warning[8,14]:invalid-regular-expression warning[445,446]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /as)df/: Unmatched ')' (2:7)
```
