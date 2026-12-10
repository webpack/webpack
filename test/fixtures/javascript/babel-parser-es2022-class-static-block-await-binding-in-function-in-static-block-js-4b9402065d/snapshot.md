## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[8,9] =[10,11] class[12,17] {[18,19] name[20,26] {[27,28] function[29,37] name[38,39] ([39,40] )[40,41] {[42,43] name[44,49] }[50,51] }[52,53] }[54,55] ;[55,56] name[58,59] =[60,61] class[62,67] {[68,69] name[70,76] {[77,78] function[79,87] name[88,89] ([89,90] name[90,95] )[95,96] {[97,98] }[98,99] }[100,101] }[102,103] ;[103,104] name[106,107] =[108,109] class[110,115] {[116,117] name[118,124] {[125,126] function[127,135] name[136,137] ([137,138] name[138,139] =[140,141] name[142,147] )[147,148] {[149,150] }[150,151] }[152,153] }[154,155] ;[155,156] name[158,159] =[160,161] class[162,167] {[168,169] name[170,176] {[177,178] function[179,187] name[188,189] ([189,190] {[190,191] [[192,193] name[193,198] ][198,199] :[199,200] name[201,202] }[203,204] )[204,205] {[206,207] }[207,208] }[209,210] }[211,212] ;[212,213] comment[214,256|216,256|214,216]// name[257,258] =[259,260] class[261,266] {[267,268] name[269,275] {[276,277] ([278,279] function[279,287] name[288,293] ([293,294] )[294,295] {[296,297] }[297,298] )[298,299] }[300,301] }[302,303] ;[303,304] end=305
```

## parses: tree

```
Program[0,305] sourceType="script"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="C"
  body[1]: ExpressionStatement[8,56]
    expression: AssignmentExpression[8,55] operator="="
      left: Identifier[8,9] name="C"
      right: ClassExpression[12,55]
        body: ClassBody[18,55]
          body: StaticBlock[20,53]
            body: FunctionDeclaration[29,51]
              id: Identifier[38,39] name="f"
              body: BlockStatement[42,51]
                body: ExpressionStatement[44,49]
                  expression: Identifier[44,49] name="await"
  body[2]: ExpressionStatement[58,104]
    expression: AssignmentExpression[58,103] operator="="
      left: Identifier[58,59] name="C"
      right: ClassExpression[62,103]
        body: ClassBody[68,103]
          body: StaticBlock[70,101]
            body: FunctionDeclaration[79,99]
              id: Identifier[88,89] name="f"
              params: Identifier[90,95] name="await"
              body: BlockStatement[97,99]
  body[3]: ExpressionStatement[106,156]
    expression: AssignmentExpression[106,155] operator="="
      left: Identifier[106,107] name="C"
      right: ClassExpression[110,155]
        body: ClassBody[116,155]
          body: StaticBlock[118,153]
            body: FunctionDeclaration[127,151]
              id: Identifier[136,137] name="f"
              params: AssignmentPattern[138,147]
                left: Identifier[138,139] name="x"
                right: Identifier[142,147] name="await"
              body: BlockStatement[149,151]
  body[4]: ExpressionStatement[158,213]
    expression: AssignmentExpression[158,212] operator="="
      left: Identifier[158,159] name="C"
      right: ClassExpression[162,212]
        body: ClassBody[168,212]
          body: StaticBlock[170,210]
            body: FunctionDeclaration[179,208]
              id: Identifier[188,189] name="f"
              params: ObjectPattern[190,204]
                properties: Property[192,202] computed kind="init"
                  key: Identifier[193,198] name="await"
                  value: Identifier[201,202] name="x"
              body: BlockStatement[206,208]
  body[5]: ExpressionStatement[257,304]
    expression: AssignmentExpression[257,303] operator="="
      left: Identifier[257,258] name="C"
      right: ClassExpression[261,303]
        body: ClassBody[267,303]
          body: StaticBlock[269,301]
            body: ExpressionStatement[278,299]
              expression: FunctionExpression[279,298]
                id: Identifier[288,293] name="await"
                body: BlockStatement[296,298]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (3:36)
```
