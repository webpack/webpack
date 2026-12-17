## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] string[40,43|41,42]="x" ,[43,44] {[45,46] name[48,60] :[60,61] true[62,66] ,[66,67] name[69,72] :[72,73] function[74,82] ([83,84] )[84,85] {[86,87] name[90,97] .[97,98] name[98,101] ([101,102] string[102,117|103,116]="got inherited" )[117,118] ;[118,119] }[121,122] }[123,124] )[124,125] ;[125,126] const[127,132] name[133,138] =[139,140] {[141,142] }[142,143] ;[143,144] name[145,150] .[150,151] name[151,152] ;[152,153] const[154,159] name[160,165] =[166,167] {[168,169] name[170,171] :[171,172] num[173,174] }[175,176] ;[176,177] var[178,181] name[182,188] =[189,190] name[191,196] .[196,197] name[197,198] ;[198,199] delete[200,206] name[207,213] .[213,214] name[214,223] .[223,224] name[224,225] ;[225,226] name[227,234] .[234,235] name[235,238] ([238,239] string[239,244|240,243]="end" )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: ExpressionStatement[0,126]
    expression: CallExpression[0,125]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="Object"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[40,43] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[45,124]
        properties[0]: Property[48,66] kind="init"
          key: Identifier[48,60] name="configurable"
          value: Literal[62,66] value=true raw="true"
        properties[1]: Property[69,122] kind="init"
          key: Identifier[69,72] name="get"
          value: FunctionExpression[74,122]
            body: BlockStatement[86,122]
              body: ExpressionStatement[90,119]
                expression: CallExpression[90,118]
                  callee: MemberExpression[90,101]
                    object: Identifier[90,97] name="console"
                    property: Identifier[98,101] name="log"
                  arguments: Literal[102,117] value="got inherited" raw="\"got inherited\""
  body[1]: VariableDeclaration[127,144] kind="const"
    declarations: VariableDeclarator[133,143]
      id: Identifier[133,138] name="plain"
      init: ObjectExpression[141,143]
  body[2]: ExpressionStatement[145,153]
    expression: MemberExpression[145,152]
      object: Identifier[145,150] name="plain"
      property: Identifier[151,152] name="x"
  body[3]: VariableDeclaration[154,177] kind="const"
    declarations: VariableDeclarator[160,176]
      id: Identifier[160,165] name="quiet"
      init: ObjectExpression[168,176]
        properties: Property[170,174] kind="init"
          key: Identifier[170,171] name="a"
          value: Literal[173,174] value=1 raw="1"
  body[4]: VariableDeclaration[178,199] kind="var"
    declarations: VariableDeclarator[182,198]
      id: Identifier[182,188] name="unread"
      init: MemberExpression[191,198]
        object: Identifier[191,196] name="quiet"
        property: Identifier[197,198] name="a"
  body[5]: ExpressionStatement[200,226]
    expression: UnaryExpression[200,225] prefix operator="delete"
      argument: MemberExpression[207,225]
        object: MemberExpression[207,223]
          object: Identifier[207,213] name="Object"
          property: Identifier[214,223] name="prototype"
        property: Identifier[224,225] name="x"
  body[6]: ExpressionStatement[227,246]
    expression: CallExpression[227,245]
      callee: MemberExpression[227,238]
        object: Identifier[227,234] name="console"
        property: Identifier[235,238] name="log"
      arguments: Literal[239,244] value="end" raw="\"end\""
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  Object.prototype,
  "x",
  {
    configurable: true,
    get: function () {
      console.log("got inherited");
    },
  }
);
const plain = {};
plain.x;
const quiet = { a: 1 };
var unread = quiet.a;
delete Object.prototype.x;
console.log("end");
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Object.prototype,"x",{configurable:true,get:function(){console.log("got inherited")}});const plain={};plain.x;const quiet={a:1};var unread=quiet.a;delete Object.prototype.x;console.log("end");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
Object.defineProperty(Object.prototype,"x",{configurable:!0,get:function(){console.log("got inherited")}});({}).x;delete Object.prototype.x,console.log("end");
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":"strict"},"mangle":{"toplevel":true}}: code

```
Object.defineProperty(Object.prototype,"x",{configurable:!0,get:function(){console.log("got inherited")}});({}).x;delete Object.prototype.x,console.log("end");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.defineProperty(Object.prototype,"x",{configurable:!0,get:function(){console.log("got inherited")}});const plain={};plain.x;const quiet={a:1};var unread=quiet.a;delete Object.prototype.x,console.log("end");
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Object.prototype, "x", {
	configurable: true,
	get: function () {
		console.log("got inherited");
	}
});
const plain = {};
plain.x;
const quiet = { a: 1 };
var unread = quiet.a;
delete Object.prototype.x;
console.log("end");

```
