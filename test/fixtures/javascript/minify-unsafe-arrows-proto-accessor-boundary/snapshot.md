## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] num[9,10] ,[10,11] name[11,12] =[12,13] {[13,14] name[14,23] ([23,24] )[24,25] {[25,26] return[26,32] string[33,41|34,40]="method" }[41,42] ,[42,43] name[43,46] name[47,48] ([48,49] )[49,50] {[50,51] return[51,57] ++/--[58,60] name[60,64] }[64,65] ,[65,66] name[66,69] name[70,71] ([71,72] name[72,73] )[73,74] {[74,75] name[75,79] _=[79,81] name[81,82] }[82,83] }[83,84] ;[84,85] name[85,86] .[86,87] name[87,88] =[88,89] num[89,90] ;[90,91] name[91,98] .[98,99] name[99,102] ([102,103] name[103,104] .[104,105] name[105,114] ([114,115] )[115,116] ,[116,117] name[117,118] .[118,119] name[119,120] ,[120,121] name[121,125] )[125,126] ;[126,127] var[127,130] name[131,132] =[132,133] {[133,134] name[134,143] :[143,144] function[144,152] ([152,153] )[153,154] {[154,155] }[155,156] }[156,157] ;[157,158] name[158,165] .[165,166] name[166,169] ([169,170] typeof[170,176] name[177,183] .[183,184] name[184,198] ([198,199] name[199,200] )[200,201] .[201,202] name[202,211] )[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: VariableDeclaration[0,85] kind="var"
    declarations[0]: VariableDeclarator[4,10]
      id: Identifier[4,8] name="seen"
      init: Literal[9,10] value=0 raw="0"
    declarations[1]: VariableDeclarator[11,84]
      id: Identifier[11,12] name="o"
      init: ObjectExpression[13,84]
        properties[0]: Property[14,42] method kind="init"
          key: Identifier[14,23] name="__proto__"
          value: FunctionExpression[23,42]
            body: BlockStatement[25,42]
              body: ReturnStatement[26,41]
                argument: Literal[33,41] value="method" raw="\"method\""
        properties[1]: Property[43,65] kind="get"
          key: Identifier[47,48] name="x"
          value: FunctionExpression[48,65]
            body: BlockStatement[50,65]
              body: ReturnStatement[51,64]
                argument: UpdateExpression[58,64] prefix operator="++"
                  argument: Identifier[60,64] name="seen"
        properties[2]: Property[66,83] kind="set"
          key: Identifier[70,71] name="x"
          value: FunctionExpression[71,83]
            params: Identifier[72,73] name="v"
            body: BlockStatement[74,83]
              body: ExpressionStatement[75,82]
                expression: AssignmentExpression[75,82] operator="+="
                  left: Identifier[75,79] name="seen"
                  right: Identifier[81,82] name="v"
  body[1]: ExpressionStatement[85,91]
    expression: AssignmentExpression[85,90] operator="="
      left: MemberExpression[85,88]
        object: Identifier[85,86] name="o"
        property: Identifier[87,88] name="x"
      right: Literal[89,90] value=3 raw="3"
  body[2]: ExpressionStatement[91,127]
    expression: CallExpression[91,126]
      callee: MemberExpression[91,102]
        object: Identifier[91,98] name="console"
        property: Identifier[99,102] name="log"
      arguments[0]: CallExpression[103,116]
        callee: MemberExpression[103,114]
          object: Identifier[103,104] name="o"
          property: Identifier[105,114] name="__proto__"
      arguments[1]: MemberExpression[117,120]
        object: Identifier[117,118] name="o"
        property: Identifier[119,120] name="x"
      arguments[2]: Identifier[121,125] name="seen"
  body[3]: VariableDeclaration[127,158] kind="var"
    declarations: VariableDeclarator[131,157]
      id: Identifier[131,132] name="p"
      init: ObjectExpression[133,157]
        properties: Property[134,156] kind="init"
          key: Identifier[134,143] name="__proto__"
          value: FunctionExpression[144,156]
            body: BlockStatement[154,156]
  body[4]: ExpressionStatement[158,212]
    expression: CallExpression[158,212]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments: UnaryExpression[170,211] prefix operator="typeof"
        argument: MemberExpression[177,211]
          object: CallExpression[177,201]
            callee: MemberExpression[177,198]
              object: Identifier[177,183] name="Object"
              property: Identifier[184,198] name="getPrototypeOf"
            arguments: Identifier[199,200] name="p"
          property: Identifier[202,211] name="prototype"
```

## prints {"mode":"beautify"}: code

```
var seen = 0,
o =
  {
    __proto__() {
      return "method";
    },
    get x() {
      return ++seen;
    },
    set x(v) {
      seen += v;
    }
  };
o.x = 3;
console.log(o.__proto__(), o.x, seen);
var p = { __proto__: function() {} };
console.log(typeof Object.getPrototypeOf(p).prototype);
```

## prints {"mode":"minify"}: code

```
var seen=0,o={__proto__(){return"method"},get x(){return++seen},set x(v){seen+=v}};o.x=3;console.log(o.__proto__(),o.x,seen);var p={__proto__:function(){}};console.log(typeof Object.getPrototypeOf(p).prototype);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true,"arrows":true}}: code

```
var seen=0,o={__proto__(){return`method`},get x(){return++seen},set x(v){seen+=v}};o.x=3;console.log(o.__proto__(),o.x,seen);var p={__proto__:function(){}};console.log(typeof Object.getPrototypeOf(p).prototype);
```

## prints {"mode":"copy"}: code

```
var seen=0,o={__proto__(){return "method"},get x(){return ++seen},set x(v){seen+=v}};o.x=3;console.log(o.__proto__(),o.x,seen);var p={__proto__:function(){}};console.log(typeof Object.getPrototypeOf(p).prototype)

```
