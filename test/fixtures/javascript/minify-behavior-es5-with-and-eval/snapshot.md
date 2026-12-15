## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,25] =[26,27] {[28,29] name[30,35] :[35,36] num[37,38] }[39,40] ;[40,41] var[42,45] name[46,50] ;[50,51] with[52,56] ([57,58] name[58,64] )[64,65] {[66,67] name[69,73] =[74,75] function[76,84] ([85,86] )[86,87] {[88,89] return[90,96] name[97,102] ;[102,103] }[104,105] ;[105,106] name[108,113] _=[114,116] num[117,118] ;[118,119] name[121,125] ([125,126] string[126,138|127,137]="value += 4" )[138,139] ;[139,140] }[141,142] name[143,150] .[150,151] name[151,154] ([154,155] name[155,160] ,[160,161] name[162,168] .[168,169] name[169,174] ,[174,175] name[176,180] ([180,181] )[181,182] )[182,183] ;[183,184] ([185,186] function[186,194] ([195,196] )[196,197] {[198,199] var[201,204] name[205,211] =[212,213] {[214,215] name[216,221] :[221,222] num[223,224] }[225,226] ;[226,227] with[229,233] ([234,235] name[235,241] )[241,242] {[243,244] name[245,252] .[252,253] name[253,256] ([256,257] name[257,262] )[262,263] ;[263,264] }[265,266] name[268,275] .[275,276] name[276,279] ([279,280] name[280,285] )[285,286] ;[286,287] }[288,289] )[289,290] ([290,291] )[291,292] ;[292,293] end=294
```

## parses: tree

```
Program[0,294] sourceType="script"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=1 raw="1"
  body[1]: VariableDeclaration[15,41] kind="var"
    declarations: VariableDeclarator[19,40]
      id: Identifier[19,25] name="object"
      init: ObjectExpression[28,40]
        properties: Property[30,38] kind="init"
          key: Identifier[30,35] name="value"
          value: Literal[37,38] value=2 raw="2"
  body[2]: VariableDeclaration[42,51] kind="var"
    declarations: VariableDeclarator[46,50]
      id: Identifier[46,50] name="read"
  body[3]: WithStatement[52,142]
    object: Identifier[58,64] name="object"
    body: BlockStatement[66,142]
      body[0]: ExpressionStatement[69,106]
        expression: AssignmentExpression[69,105] operator="="
          left: Identifier[69,73] name="read"
          right: FunctionExpression[76,105]
            body: BlockStatement[88,105]
              body: ReturnStatement[90,103]
                argument: Identifier[97,102] name="value"
      body[1]: ExpressionStatement[108,119]
        expression: AssignmentExpression[108,118] operator="+="
          left: Identifier[108,113] name="value"
          right: Literal[117,118] value=3 raw="3"
      body[2]: ExpressionStatement[121,140]
        expression: CallExpression[121,139]
          callee: Identifier[121,125] name="eval"
          arguments: Literal[126,138] value="value += 4" raw="\"value += 4\""
  body[4]: ExpressionStatement[143,184]
    expression: CallExpression[143,183]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments[0]: Identifier[155,160] name="value"
      arguments[1]: MemberExpression[162,174]
        object: Identifier[162,168] name="object"
        property: Identifier[169,174] name="value"
      arguments[2]: CallExpression[176,182]
        callee: Identifier[176,180] name="read"
  body[5]: ExpressionStatement[185,293]
    expression: CallExpression[185,292]
      callee: FunctionExpression[186,289]
        body: BlockStatement[198,289]
          body[0]: VariableDeclaration[201,227] kind="var"
            declarations: VariableDeclarator[205,226]
              id: Identifier[205,211] name="object"
              init: ObjectExpression[214,226]
                properties: Property[216,224] kind="init"
                  key: Identifier[216,221] name="value"
                  value: Literal[223,224] value=5 raw="5"
          body[1]: WithStatement[229,266]
            object: Identifier[235,241] name="object"
            body: BlockStatement[243,266]
              body: ExpressionStatement[245,264]
                expression: CallExpression[245,263]
                  callee: MemberExpression[245,256]
                    object: Identifier[245,252] name="console"
                    property: Identifier[253,256] name="log"
                  arguments: Identifier[257,262] name="value"
          body[2]: ExpressionStatement[268,287]
            expression: CallExpression[268,286]
              callee: MemberExpression[268,279]
                object: Identifier[268,275] name="console"
                property: Identifier[276,279] name="log"
              arguments: Identifier[280,285] name="value"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (4:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var value=1;var object={value:2};var read;with(object){read=function(){return value};value+=3;eval("value += 4")}console.log(value,object.value,read());(function(){var object={value:5};with(object){console.log(value)}console.log(value)})();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var value=1,object={value:2},read;with(object)read=function(){return value},value+=3,eval("value += 4");console.log(value,object.value,read()),function(){var object={value:5};with(object)console.log(value);console.log(value)}();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var value=1,object={value:2},read;with(object)read=function(){return value},value+=3,eval("value += 4");console.log(value,object.value,read()),function(){var e={value:5};with(e)console.log(value);console.log(value)}();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var value=1,object={value:2},read;with(object)read=function(){return value},value+=3,eval("value += 4");console.log(value,object.value,read()),function(){var object={value:5};with(object)console.log(value);console.log(value)}();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var value=1,object={value:2},read
with(object)read=function(){return value},value+=3,eval("value += 4")
console.log(value,object.value,read());(function(){var e={value:5}
with(e)console.log(value)
console.log(value)})()

```
