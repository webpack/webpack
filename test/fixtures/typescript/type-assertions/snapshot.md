## blanks: errors

```
error[10,11]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,352] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,7] name="a"
      init: TSTypeAssertion[10,23]
        typeAnnotation: TSStringKeyword[11,17]
        expression: Identifier[18,23] name="value"
  body[1]: VariableDeclaration[25,62] kind="const"
    declarations: VariableDeclarator[31,61]
      id: Identifier[31,32] name="b"
      init: TSTypeAssertion[35,61]
        typeAnnotation: TSTypeReference[36,49]
          typeName: Identifier[36,41] name="Array"
          typeArguments: TSTypeParameterInstantiation[41,49]
            params: TSStringKeyword[42,48]
        expression: MemberExpression[50,61]
          object: Identifier[50,55] name="value"
          property: Identifier[56,61] name="items"
  body[2]: VariableDeclaration[63,86] kind="const"
    declarations: VariableDeclarator[69,85]
      id: Identifier[69,70] name="c"
      init: TSTypeAssertion[73,85]
        typeAnnotation: TSTypeReference[74,79]
          typeName: Identifier[74,79] name="const"
        expression: ArrayExpression[80,85]
          elements: Literal[81,84] value="a" raw="\"a\""
  body[3]: VariableDeclaration[87,108] kind="const"
    declarations: VariableDeclarator[93,107]
      id: Identifier[93,94] name="d"
      init: TSTypeAssertion[97,107]
        typeAnnotation: TSTypeReference[98,99]
          typeName: Identifier[98,99] name="T"
        expression: Identifier[101,106] name="value"
  body[4]: VariableDeclaration[109,140] kind="const"
    declarations: VariableDeclarator[115,139]
      id: Identifier[115,116] name="e"
      init: ArrowFunctionExpression[119,139] expression
        typeParameters: TSTypeParameterDeclaration[119,123]
          params: TSTypeParameter[120,121]
            name: Identifier[120,121] name="T"
        params: Identifier[124,129] name="value"
        body: Identifier[134,139] name="value"
  body[5]: VariableDeclaration[141,197] kind="const"
    declarations: VariableDeclarator[147,196]
      id: Identifier[147,148] name="f"
      init: ArrowFunctionExpression[151,196] expression
        typeParameters: TSTypeParameterDeclaration[151,174]
          params: TSTypeParameter[152,173] const
            name: Identifier[158,159] name="T"
            constraint: TSTypeReference[168,169]
              typeName: Identifier[168,169] name="U"
            default: TSTypeReference[172,173]
              typeName: Identifier[172,173] name="V"
        params: Identifier[175,183] name="value"
          typeAnnotation: TSTypeAnnotation[180,183]
            typeAnnotation: TSTypeReference[182,183]
              typeName: Identifier[182,183] name="T"
        returnType: TSTypeAnnotation[184,187]
          typeAnnotation: TSTypeReference[186,187]
            typeName: Identifier[186,187] name="T"
        body: Identifier[191,196] name="value"
  body[6]: ExpressionStatement[198,220]
    expression: AssignmentExpression[198,219] operator="="
      left: MemberExpression[198,215]
        object: TSTypeAssertion[199,210]
          typeAnnotation: TSAnyKeyword[200,203]
          expression: Identifier[204,210] name="target"
        property: Identifier[212,215] name="key"
      right: Literal[218,219] value=1 raw="1"
  body[7]: ExpressionStatement[221,245]
    expression: AssignmentExpression[221,244] operator="="
      left: MemberExpression[221,240]
        object: TSAsExpression[222,235]
          expression: Identifier[222,228] name="target"
          typeAnnotation: TSAnyKeyword[232,235]
        property: Identifier[237,240] name="key"
      right: Literal[243,244] value=1 raw="1"
  body[8]: ExpressionStatement[246,278]
    expression: AssignmentExpression[246,277] operator="="
      left: ArrayPattern[246,270]
        elements[0]: TSNonNullExpression[247,249]
          expression: Identifier[247,248] name="a"
        elements[1]: TSAsExpression[252,260]
          expression: Identifier[252,253] name="b"
          typeAnnotation: TSAnyKeyword[257,260]
        elements[2]: TSTypeAssertion[263,269]
          typeAnnotation: TSAnyKeyword[264,267]
          expression: Identifier[268,269] name="c"
      right: Identifier[273,277] name="list"
  body[9]: ExpressionStatement[279,322]
    expression: AssignmentExpression[280,320] operator="="
      left: ObjectPattern[280,311]
        properties[0]: Property[282,287] kind="init"
          key: Identifier[282,283] name="a"
          value: TSNonNullExpression[285,287]
            expression: Identifier[285,286] name="a"
        properties[1]: Property[289,309] kind="init"
          key: Identifier[289,290] name="b"
          value: TSSatisfiesExpression[293,308]
            expression: Identifier[293,294] name="b"
            typeAnnotation: TSAnyKeyword[305,308]
      right: Identifier[314,320] name="object"
  body[10]: ExpressionStatement[323,331]
    expression: AssignmentExpression[323,330] operator="+="
      left: TSNonNullExpression[323,325]
        expression: Identifier[323,324] name="a"
      right: Literal[329,330] value=1 raw="1"
  body[11]: ForOfStatement[332,351]
    left: TSNonNullExpression[337,339]
      expression: Identifier[337,338] name="a"
    right: Identifier[343,347] name="list"
    body: BlockStatement[349,351]
```
