## parses: tree

```
Program[0,302] sourceType="module"
  body[0]: VariableDeclaration[0,57] kind="const"
    declarations: VariableDeclarator[6,56]
      id: Identifier[6,13] name="awaited"
      init: ArrowFunctionExpression[16,56] expression
        params: AssignmentPattern[17,47]
          left: Identifier[17,18] name="a"
          right: ArrowFunctionExpression[21,47] expression async
            body: AwaitExpression[33,47]
              argument: JSXElement[39,47]
                openingElement: JSXOpeningElement[39,42]
                  name: JSXIdentifier[40,41] name="b"
                children: JSXText[42,43] value="'" raw="'"
                closingElement: JSXClosingElement[43,47]
                  name: JSXIdentifier[45,46] name="b"
        returnType: TSTypeAnnotation[48,51]
          typeAnnotation: TSTypeReference[50,51]
            typeName: Identifier[50,51] name="c"
        body: Identifier[55,56] name="a"
  body[1]: VariableDeclaration[58,116] kind="const"
    declarations: VariableDeclarator[64,115]
      id: Identifier[64,68] name="body"
      init: ConditionalExpression[71,115]
        test: Identifier[71,72] name="d"
        consequent: ArrowFunctionExpression[75,111] expression
          params: Identifier[76,77] name="a"
          returnType: TSTypeAnnotation[78,81]
            typeAnnotation: TSTypeReference[80,81]
              typeName: Identifier[80,81] name="c"
          body: ArrowFunctionExpression[85,111] expression async
            body: AwaitExpression[97,111]
              argument: JSXElement[103,111]
                openingElement: JSXOpeningElement[103,106]
                  name: JSXIdentifier[104,105] name="b"
                children: JSXText[106,107] value=":" raw=":"
                closingElement: JSXClosingElement[107,111]
                  name: JSXIdentifier[109,110] name="b"
        alternate: Identifier[114,115] name="e"
  body[2]: VariableDeclaration[117,186] kind="const"
    declarations: VariableDeclarator[123,185]
      id: Identifier[123,127] name="each"
      init: ArrowFunctionExpression[130,185] expression
        params: AssignmentPattern[131,176]
          left: Identifier[131,132] name="a"
          right: ArrowFunctionExpression[135,176]
            body: BlockStatement[141,176]
              body: ForOfStatement[143,174]
                left: VariableDeclaration[148,155] kind="const"
                  declarations: VariableDeclarator[154,155]
                    id: Identifier[154,155] name="b"
                right: JSXElement[159,167]
                  openingElement: JSXOpeningElement[159,162]
                    name: JSXIdentifier[160,161] name="c"
                  children: JSXText[162,163] value="'" raw="'"
                  closingElement: JSXClosingElement[163,167]
                    name: JSXIdentifier[165,166] name="c"
                body: ExpressionStatement[169,174]
                  expression: CallExpression[169,173]
                    callee: Identifier[169,170] name="d"
                    arguments: Identifier[171,172] name="b"
        returnType: TSTypeAnnotation[177,180]
          typeAnnotation: TSTypeReference[179,180]
            typeName: Identifier[179,180] name="c"
        body: Identifier[184,185] name="a"
  body[3]: VariableDeclaration[187,250] kind="const"
    declarations: VariableDeclarator[193,249]
      id: Identifier[193,200] name="yielded"
      init: ArrowFunctionExpression[203,249] expression
        params: AssignmentPattern[204,240]
          left: Identifier[204,205] name="a"
          right: FunctionExpression[208,240] generator
            body: BlockStatement[221,240]
              body: ExpressionStatement[223,238]
                expression: YieldExpression[223,237]
                  argument: JSXElement[229,237]
                    openingElement: JSXOpeningElement[229,232]
                      name: JSXIdentifier[230,231] name="b"
                    children: JSXText[232,233] value="'" raw="'"
                    closingElement: JSXClosingElement[233,237]
                      name: JSXIdentifier[235,236] name="b"
        returnType: TSTypeAnnotation[241,244]
          typeAnnotation: TSTypeReference[243,244]
            typeName: Identifier[243,244] name="c"
        body: Identifier[248,249] name="a"
  body[4]: VariableDeclaration[251,301] kind="const"
    declarations: VariableDeclarator[257,300]
      id: Identifier[257,265] name="compared"
      init: ArrowFunctionExpression[268,300] expression
        params[0]: AssignmentPattern[269,279]
          left: Identifier[269,270] name="a"
          right: BinaryExpression[273,279] operator="<"
            left: Identifier[273,275] name="of"
            right: Identifier[278,279] name="b"
        params[1]: AssignmentPattern[281,291]
          left: Identifier[281,282] name="c"
          right: BinaryExpression[285,291] operator=">"
            left: Identifier[285,287] name="of"
            right: Identifier[290,291] name="d"
        returnType: TSTypeAnnotation[292,295]
          typeAnnotation: TSTypeReference[294,295]
            typeName: Identifier[294,295] name="e"
        body: Identifier[299,300] name="a"
```
