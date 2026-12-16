## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] name[23,27] ([27,28] string[28,30|29,29]="" )[30,31] ;[31,32] }[33,34] function[35,43] name[44,50] ([50,51] name[51,56] ,[56,57] name[58,63] )[63,64] {[65,66] name[68,75] .[75,76] name[76,79] ([79,80] name[80,85] ,[85,86] name[87,92] )[92,93] ;[93,94] }[95,96] var[97,100] name[101,106] =[107,108] {[109,110] name[111,120] :[120,121] string[122,133|123,132]="from with" }[134,135] ;[135,136] with[137,141] ([142,143] name[143,148] )[148,149] name[150,156] ([156,157] name[157,166] ,[166,167] string[168,174|169,173]="with" )[174,175] ;[175,176] name[177,183] ([183,184] name[184,193] ,[193,194] string[195,206|196,205]="top level" )[206,207] ;[207,208] name[209,217] ([217,218] )[218,219] ;[219,220] end=221
```

## parses: tree

```
Program[0,221] sourceType="script"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,17] name="shadowed"
    body: BlockStatement[20,34]
      body: ExpressionStatement[23,32]
        expression: CallExpression[23,31]
          callee: Identifier[23,27] name="eval"
          arguments: Literal[28,30] raw="\"\""
  body[1]: FunctionDeclaration[35,96]
    id: Identifier[44,50] name="report"
    params[0]: Identifier[51,56] name="value"
    params[1]: Identifier[58,63] name="label"
    body: BlockStatement[65,96]
      body: ExpressionStatement[68,94]
        expression: CallExpression[68,93]
          callee: MemberExpression[68,79]
            object: Identifier[68,75] name="console"
            property: Identifier[76,79] name="log"
          arguments[0]: Identifier[80,85] name="label"
          arguments[1]: Identifier[87,92] name="value"
  body[2]: VariableDeclaration[97,136] kind="var"
    declarations: VariableDeclarator[101,135]
      id: Identifier[101,106] name="scope"
      init: ObjectExpression[109,135]
        properties: Property[111,133] kind="init"
          key: Identifier[111,120] name="undefined"
          value: Literal[122,133] value="from with" raw="\"from with\""
  body[3]: WithStatement[137,176]
    object: Identifier[143,148] name="scope"
    body: ExpressionStatement[150,176]
      expression: CallExpression[150,175]
        callee: Identifier[150,156] name="report"
        arguments[0]: Identifier[157,166] name="undefined"
        arguments[1]: Literal[168,174] value="with" raw="\"with\""
  body[4]: ExpressionStatement[177,208]
    expression: CallExpression[177,207]
      callee: Identifier[177,183] name="report"
      arguments[0]: Identifier[184,193] name="undefined"
      arguments[1]: Literal[195,206] value="top level" raw="\"top level\""
  body[5]: ExpressionStatement[209,220]
    expression: CallExpression[209,219]
      callee: Identifier[209,217] name="shadowed"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (8:0)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function shadowed(){eval("")}function report(value,label){console.log(label,value)}var scope={undefined:"from with"};with(scope)report(undefined,"with");report(undefined,"top level"),shadowed();
```
