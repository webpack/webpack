## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] }[18,19] var[20,23] name[24,29] ;[29,30] name[31,38] .[38,39] name[39,42] ([42,43] typeof[43,49] name[50,55] )[55,56] ;[56,57] function[58,66] name[67,74] ([74,75] )[75,76] {[77,78] name[80,87] .[87,88] name[88,91] ([91,92] typeof[92,98] name[99,104] )[104,105] ;[105,106] var[108,111] name[112,117] ;[117,118] function[120,128] name[129,134] ([134,135] )[135,136] {[137,138] }[138,139] }[140,141] name[142,149] ([149,150] )[150,151] ;[151,152] function[153,161] name[162,167] ([167,168] )[168,169] {[170,171] }[171,172] var[173,176] name[177,182] ;[182,183] var[184,187] name[188,193] ;[193,194] name[195,202] .[202,203] name[203,206] ([206,207] typeof[207,213] name[214,219] )[219,220] ;[220,221] function[222,230] name[231,237] ([237,238] )[238,239] {[240,241] }[241,242] var[243,246] name[247,253] =[254,255] num[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] typeof[271,277] name[278,284] )[284,285] ;[285,286] function[287,295] name[296,304] ([304,305] )[305,306] {[307,308] }[308,309] var[310,313] name[314,322] ;[322,323] name[324,332] =[333,334] string[335,341|336,340]="text" ;[341,342] name[343,350] .[350,351] name[351,354] ([354,355] typeof[355,361] name[362,370] )[370,371] ;[371,372] function[373,381] name[382,386] ([386,387] )[387,388] {[389,390] }[390,391] var[392,395] name[396,400] ;[400,401] name[402,409] .[409,410] name[410,413] ([413,414] typeof[414,420] name[421,425] ,[425,426] name[427,431] .[431,432] name[432,438] )[438,439] ;[439,440] end=441
```

## parses: tree

```
Program[0,441] sourceType="script"
  body[0]: FunctionDeclaration[0,19]
    id: Identifier[9,14] name="plain"
    body: BlockStatement[17,19]
  body[1]: VariableDeclaration[20,30] kind="var"
    declarations: VariableDeclarator[24,29]
      id: Identifier[24,29] name="plain"
  body[2]: ExpressionStatement[31,57]
    expression: CallExpression[31,56]
      callee: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
      arguments: UnaryExpression[43,55] prefix operator="typeof"
        argument: Identifier[50,55] name="plain"
  body[3]: FunctionDeclaration[58,141]
    id: Identifier[67,74] name="hoisted"
    body: BlockStatement[77,141]
      body[0]: ExpressionStatement[80,106]
        expression: CallExpression[80,105]
          callee: MemberExpression[80,91]
            object: Identifier[80,87] name="console"
            property: Identifier[88,91] name="log"
          arguments: UnaryExpression[92,104] prefix operator="typeof"
            argument: Identifier[99,104] name="inner"
      body[1]: VariableDeclaration[108,118] kind="var"
        declarations: VariableDeclarator[112,117]
          id: Identifier[112,117] name="inner"
      body[2]: FunctionDeclaration[120,139]
        id: Identifier[129,134] name="inner"
        body: BlockStatement[137,139]
  body[4]: ExpressionStatement[142,152]
    expression: CallExpression[142,151]
      callee: Identifier[142,149] name="hoisted"
  body[5]: FunctionDeclaration[153,172]
    id: Identifier[162,167] name="twice"
    body: BlockStatement[170,172]
  body[6]: VariableDeclaration[173,183] kind="var"
    declarations: VariableDeclarator[177,182]
      id: Identifier[177,182] name="twice"
  body[7]: VariableDeclaration[184,194] kind="var"
    declarations: VariableDeclarator[188,193]
      id: Identifier[188,193] name="twice"
  body[8]: ExpressionStatement[195,221]
    expression: CallExpression[195,220]
      callee: MemberExpression[195,206]
        object: Identifier[195,202] name="console"
        property: Identifier[203,206] name="log"
      arguments: UnaryExpression[207,219] prefix operator="typeof"
        argument: Identifier[214,219] name="twice"
  body[9]: FunctionDeclaration[222,242]
    id: Identifier[231,237] name="valued"
    body: BlockStatement[240,242]
  body[10]: VariableDeclaration[243,258] kind="var"
    declarations: VariableDeclarator[247,257]
      id: Identifier[247,253] name="valued"
      init: Literal[256,257] value=1 raw="1"
  body[11]: ExpressionStatement[259,286]
    expression: CallExpression[259,285]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments: UnaryExpression[271,284] prefix operator="typeof"
        argument: Identifier[278,284] name="valued"
  body[12]: FunctionDeclaration[287,309]
    id: Identifier[296,304] name="assigned"
    body: BlockStatement[307,309]
  body[13]: VariableDeclaration[310,323] kind="var"
    declarations: VariableDeclarator[314,322]
      id: Identifier[314,322] name="assigned"
  body[14]: ExpressionStatement[324,342]
    expression: AssignmentExpression[324,341] operator="="
      left: Identifier[324,332] name="assigned"
      right: Literal[335,341] value="text" raw="\"text\""
  body[15]: ExpressionStatement[343,372]
    expression: CallExpression[343,371]
      callee: MemberExpression[343,354]
        object: Identifier[343,350] name="console"
        property: Identifier[351,354] name="log"
      arguments: UnaryExpression[355,370] prefix operator="typeof"
        argument: Identifier[362,370] name="assigned"
  body[16]: FunctionDeclaration[373,391]
    id: Identifier[382,386] name="read"
    body: BlockStatement[389,391]
  body[17]: VariableDeclaration[392,401] kind="var"
    declarations: VariableDeclarator[396,400]
      id: Identifier[396,400] name="read"
  body[18]: ExpressionStatement[402,440]
    expression: CallExpression[402,439]
      callee: MemberExpression[402,413]
        object: Identifier[402,409] name="console"
        property: Identifier[410,413] name="log"
      arguments[0]: UnaryExpression[414,425] prefix operator="typeof"
        argument: Identifier[421,425] name="read"
      arguments[1]: MemberExpression[427,438]
        object: Identifier[427,431] name="read"
        property: Identifier[432,438] name="length"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'plain' has already been declared (2:4)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function plain(){}console.log(typeof plain);function hoisted(){console.log("function")}hoisted();function twice(){}console.log(typeof twice);function valued(){}var valued=1;console.log(typeof valued);function assigned(){}var assigned="text";console.log(typeof assigned);function read(){}console.log(typeof read,read.length);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function plain(){}console.log(typeof plain);function hoisted(){console.log("function")}hoisted();function twice(){}console.log(typeof twice);function valued(){}var valued=1;console.log(typeof valued);function assigned(){}var assigned="text";console.log(typeof assigned);function read(){}console.log(typeof read,read.length);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("function"),console.log("function"),console.log("function"),console.log(typeof 1),console.log(typeof"text");function read(){}console.log("function",read.length);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log("function"),console.log("function"),console.log("function"),console.log(typeof 1),console.log(typeof"text");function t(){}console.log(typeof t,t.length);
```
