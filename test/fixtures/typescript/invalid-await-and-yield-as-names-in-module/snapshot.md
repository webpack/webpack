## blanks: errors

```
error[47,51]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,215] sourceType="module"
  body[0]: FunctionDeclaration[0,90] async
    id: Identifier[15,16] name="a"
    body: BlockStatement[19,90]
      body[0]: VariableDeclaration[22,45] kind="let"
        declarations: VariableDeclarator[26,44]
          id: Identifier[26,44] name="b"
            typeAnnotation: TSTypeAnnotation[27,44]
              typeAnnotation: TSFunctionType[29,44]
                params: Identifier[30,38] name="await"
                  typeAnnotation: TSTypeAnnotation[35,38]
                    typeAnnotation: TSTypeReference[37,38]
                      typeName: Identifier[37,38] name="c"
                returnType: TSTypeAnnotation[40,44]
                  typeAnnotation: TSTypeReference[43,44]
                    typeName: Identifier[43,44] name="d"
      body[1]: TSEnumDeclaration[47,78]
        id: Identifier[52,53] name="e"
        body: TSEnumBody[54,78]
          members[0]: TSEnumMember[56,65]
            id: Identifier[56,61] name="await"
            initializer: Literal[64,65] value=1 raw="1"
          members[1]: TSEnumMember[67,76]
            id: Identifier[67,68] name="f"
            initializer: Identifier[71,76] name="await"
      body[2]: ExpressionStatement[80,88]
        expression: AwaitExpression[80,87]
          argument: Identifier[86,87] name="b"
  body[1]: FunctionDeclaration[91,181] generator
    id: Identifier[101,102] name="g"
    body: BlockStatement[105,181]
      body[0]: TSTypeAliasDeclaration[108,136]
        id: Identifier[113,114] name="h"
        typeAnnotation: TSTypeLiteral[117,135]
          members: TSMethodSignature[119,133] kind="method"
            key: Identifier[119,120] name="i"
            params: Identifier[121,129] name="yield"
              typeAnnotation: TSTypeAnnotation[126,129]
                typeAnnotation: TSTypeReference[128,129]
                  typeName: Identifier[128,129] name="j"
            returnType: TSTypeAnnotation[130,133]
              typeAnnotation: TSTypeReference[132,133]
                typeName: Identifier[132,133] name="k"
      body[1]: TSEnumDeclaration[138,169]
        id: Identifier[143,144] name="l"
        body: TSEnumBody[145,169]
          members[0]: TSEnumMember[147,156]
            id: Identifier[147,152] name="yield"
            initializer: Literal[155,156] value=1 raw="1"
          members[1]: TSEnumMember[158,167]
            id: Identifier[158,159] name="m"
            initializer: Identifier[162,167] name="yield"
      body[2]: ExpressionStatement[171,179]
        expression: YieldExpression[171,178]
          argument: Identifier[177,178] name="b"
  body[2]: ExpressionStatement[182,214]
    expression: ArrowFunctionExpression[182,213] expression async
      params: Identifier[189,207] name="n"
        typeAnnotation: TSTypeAnnotation[190,207]
          typeAnnotation: TSFunctionType[192,207]
            params: Identifier[193,201] name="await"
              typeAnnotation: TSTypeAnnotation[198,201]
                typeAnnotation: TSTypeReference[200,201]
                  typeName: Identifier[200,201] name="o"
            returnType: TSTypeAnnotation[203,207]
              typeAnnotation: TSTypeReference[206,207]
                typeName: Identifier[206,207] name="p"
      body: Identifier[212,213] name="q"
```

## writes TypeScript's nodes: errors

```
warning[30,35]:await-not-in-async-context warning[30,35]:unexpected-reserved-word warning[71,76]:await-not-in-async-context warning[71,76]:unexpected-reserved-word warning[121,126]:unexpected-reserved-word warning[162,167]:unexpected-reserved-word warning[193,198]:await-not-in-async-context warning[193,198]:unexpected-reserved-word
```
