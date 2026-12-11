## tokenizes: tokens

```
name[0,3] name[4,11] =[12,13] [[14,15] string[18,23|19,22]="FOO" ,[23,24] string[27,32|28,31]="BAR" ,[32,33] comment[36,46|38,46|36,38]// ][47,48] ;[48,49] name[51,54] ([54,55] {[55,56] }[56,57] ,[57,58] comment[61,71|63,71|61,63]// )[72,73] ;[73,74] name[76,77] =[78,79] {[80,81] name[84,89] ,[89,90] comment[93,103|95,103|93,95]// }[104,105] ;[105,106] name[108,109] =[110,111] {[112,113] name[116,121] ,[121,122] comment[126,136|128,136|126,128]// }[137,138] ;[138,139] function[141,149] name[150,175] ([175,176] name[179,204] ,[204,205] name[208,233] comment[236,246|238,246|236,238]// )[247,248] {[249,250] name[253,254] }[255,256] function[257,265] name[266,291] ([291,292] name[295,320] ,[320,321] name[324,349] ,[349,350] comment[353,363|355,363|353,355]// )[364,365] {[366,367] name[370,371] }[372,373] this[375,379] .[379,380] name[380,392] ([392,393] function[393,401] ([401,402] name[402,403] )[403,404] comment[407,417|409,415|407,409]/* {[418,419] name[422,429] .[429,430] name[430,433] ([433,434] )[434,435] }[436,437] )[437,438] ;[438,439] this[440,444] .[444,445] name[445,457] ([457,458] function[458,466] ([466,467] name[467,468] )[468,469] comment[470,480|472,478|470,472]/* {[481,482] name[485,492] .[492,493] name[493,496] ([496,497] )[497,498] }[499,500] )[500,501] ;[501,502] end=503
```

## parses: tree

```
Program[0,503] sourceType="script"
  body[0]: VariableDeclaration[0,49] kind="let"
    declarations: VariableDeclarator[4,48]
      id: Identifier[4,11] name="example"
      init: ArrayExpression[14,48]
        elements[0]: Literal[18,23] value="FOO" raw="'FOO'"
        elements[1]: Literal[27,32] value="BAR" raw="'BAR'"
  body[1]: ExpressionStatement[51,74]
    expression: CallExpression[51,73]
      callee: Identifier[51,54] name="foo"
      arguments: ObjectExpression[55,57]
  body[2]: ExpressionStatement[76,106]
    expression: AssignmentExpression[76,105] operator="="
      left: Identifier[76,77] name="o"
      right: ObjectExpression[80,105]
        properties: Property[84,89] shorthand kind="init"
          key: Identifier[84,89] name="state"
          value: Identifier[84,89] name="state"
  body[3]: ExpressionStatement[108,139]
    expression: AssignmentExpression[108,138] operator="="
      left: Identifier[108,109] name="o"
      right: ObjectExpression[112,138]
        properties: Property[116,121] shorthand kind="init"
          key: Identifier[116,121] name="state"
          value: Identifier[116,121] name="state"
  body[4]: FunctionDeclaration[141,256]
    id: Identifier[150,175] name="supersupersupersuperLongF"
    params[0]: Identifier[179,204] name="supersupersupersuperLongA"
    params[1]: Identifier[208,233] name="supersupersupersuperLongB"
    body: BlockStatement[249,256]
      body: ExpressionStatement[253,254]
        expression: Identifier[253,254] name="a"
  body[5]: FunctionDeclaration[257,373]
    id: Identifier[266,291] name="supersupersupersuperLongF"
    params[0]: Identifier[295,320] name="supersupersupersuperLongA"
    params[1]: Identifier[324,349] name="supersupersupersuperLongB"
    body: BlockStatement[366,373]
      body: ExpressionStatement[370,371]
        expression: Identifier[370,371] name="a"
  body[6]: ExpressionStatement[375,439]
    expression: CallExpression[375,438]
      callee: MemberExpression[375,392]
        object: ThisExpression[375,379]
        property: Identifier[380,392] name="getAttribute"
      arguments: FunctionExpression[393,437]
        params: Identifier[402,403] name="s"
        body: BlockStatement[418,437]
          body: ExpressionStatement[422,435]
            expression: CallExpression[422,435]
              callee: MemberExpression[422,433]
                object: Identifier[422,429] name="console"
                property: Identifier[430,433] name="log"
  body[7]: ExpressionStatement[440,502]
    expression: CallExpression[440,501]
      callee: MemberExpression[440,457]
        object: ThisExpression[440,444]
        property: Identifier[445,457] name="getAttribute"
      arguments: FunctionExpression[458,500]
        params: Identifier[467,468] name="s"
        body: BlockStatement[481,500]
          body: ExpressionStatement[485,498]
            expression: CallExpression[485,498]
              callee: MemberExpression[485,496]
                object: Identifier[485,492] name="console"
                property: Identifier[493,496] name="log"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'supersupersupersuperLongF' has already been declared (29:9)
```
