## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,8] ([8,9] `[9,10] template[10,11] ${[11,13] name[13,14] }[14,15] template[15,15] `[15,16] )[16,17] ,[17,18] name[18,23] ([23,24] {[24,25] }[25,26] )[26,27] ,[27,28] name[28,33] ([33,34] [[34,35] ][35,36] )[36,37] ,[37,38] name[38,43] ([43,44] function[44,52] ([52,53] )[53,54] {[54,55] }[55,56] )[56,57] ,[57,58] name[58,63] ([63,64] ([64,65] )[65,66] =>[66,68] num[68,69] )[69,70] ,[70,71] name[71,76] ([76,77] class[77,82] {[82,83] }[83,84] )[84,85] ,[85,86] name[86,91] ([91,92] null[92,96] )[96,97] ,[97,98] name[98,103] ([103,104] true[104,108] )[108,109] ,[109,110] name[110,115] ([115,116] !/~[116,117] num[117,118] )[118,119] ,[119,120] name[120,125] ([125,126] regexp[126,129|127,128]=/a/ )[129,130] ][130,131] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: ExpressionStatement[0,131]
    expression: AssignmentExpression[0,131] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,131]
        elements[0]: CallExpression[3,17]
          callee: Identifier[3,8] name="Array"
          arguments: TemplateLiteral[9,16]
            quasis[0]: TemplateElement[10,11] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[15,15] value={"raw":"","cooked":""} tail
            expressions: Identifier[13,14] name="b"
        elements[1]: CallExpression[18,27]
          callee: Identifier[18,23] name="Array"
          arguments: ObjectExpression[24,26]
        elements[2]: CallExpression[28,37]
          callee: Identifier[28,33] name="Array"
          arguments: ArrayExpression[34,36]
        elements[3]: CallExpression[38,57]
          callee: Identifier[38,43] name="Array"
          arguments: FunctionExpression[44,56]
            body: BlockStatement[54,56]
        elements[4]: CallExpression[58,70]
          callee: Identifier[58,63] name="Array"
          arguments: ArrowFunctionExpression[64,69] expression
            body: Literal[68,69] value=1 raw="1"
        elements[5]: CallExpression[71,85]
          callee: Identifier[71,76] name="Array"
          arguments: ClassExpression[77,84]
            body: ClassBody[82,84]
        elements[6]: CallExpression[86,97]
          callee: Identifier[86,91] name="Array"
          arguments: Literal[92,96] raw="null"
        elements[7]: CallExpression[98,109]
          callee: Identifier[98,103] name="Array"
          arguments: Literal[104,108] value=true raw="true"
        elements[8]: CallExpression[110,119]
          callee: Identifier[110,115] name="Array"
          arguments: UnaryExpression[116,118] prefix operator="!"
            argument: Literal[117,118] value=0 raw="0"
        elements[9]: CallExpression[120,130]
          callee: Identifier[120,125] name="Array"
          arguments: Literal[126,129] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    Array(`a${b}`),
    Array({}),
    Array([]),
    Array(function() {}),
    Array(() => 1),
    Array(class {}),
    Array(null),
    Array(true),
    Array(!0),
    Array(/a/)
  ];
```

## prints {"mode":"minify"}: code

```
x=[Array(`a${b}`),Array({}),Array([]),Array(function(){}),Array(()=>1),Array(class{}),Array(null),Array(true),Array(!0),Array(/a/)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[`a${b}`],[{}],[[]],[function(){}],[()=>1],[class{}],[null],[!0],Array(!0),[/a/]];
```

## prints {"mode":"copy"}: code

```
x=[Array(`a${b}`),Array({}),Array([]),Array(function(){}),Array(()=>1),Array(class{}),Array(null),Array(true),Array(!0),Array(/a/)]
```
