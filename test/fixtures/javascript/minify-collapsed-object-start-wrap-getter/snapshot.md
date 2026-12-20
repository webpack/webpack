## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,24] .[24,25] name[25,31] =[32,33] [[34,35] ][35,36] ;[36,37] name[38,44] .[44,45] name[45,59] ([59,60] name[60,66] .[66,67] name[67,76] ,[76,77] string[78,88|79,87]="observed" ,[88,89] {[90,91] name[93,105] :[105,106] true[107,111] ,[111,112] name[114,117] ([117,118] )[118,119] {[120,121] name[124,134] .[134,135] name[135,141] .[141,142] name[142,146] ([146,147] this[147,151] ==/!=/===/!==[152,155] name[156,162] .[162,163] name[163,172] )[172,173] ;[173,174] return[177,183] num[184,185] ;[185,186] }[188,189] }[190,191] )[191,192] ;[192,193] const[194,199] name[200,206] =[207,208] {[209,210] }[210,211] ;[211,212] name[213,219] .[219,220] name[220,228] ;[228,229] delete[230,236] name[237,243] .[243,244] name[244,253] .[253,254] name[254,262] ;[262,263] name[264,271] .[271,272] name[272,275] ([275,276] name[276,286] .[286,287] name[287,293] .[293,294] name[294,298] ([298,299] string[299,302|300,301]="|" )[302,303] )[303,304] ;[304,305] export[306,312] {[313,314] }[314,315] ;[315,316] end=317
```

## parses: tree

```
Program[0,317] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,37]
    expression: AssignmentExpression[14,36] operator="="
      left: MemberExpression[14,31]
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,31] name="events"
      right: ArrayExpression[34,36]
  body[2]: ExpressionStatement[38,193]
    expression: CallExpression[38,192]
      callee: MemberExpression[38,59]
        object: Identifier[38,44] name="Object"
        property: Identifier[45,59] name="defineProperty"
      arguments[0]: MemberExpression[60,76]
        object: Identifier[60,66] name="Object"
        property: Identifier[67,76] name="prototype"
      arguments[1]: Literal[78,88] value="observed" raw="\"observed\""
      arguments[2]: ObjectExpression[90,191]
        properties[0]: Property[93,111] kind="init"
          key: Identifier[93,105] name="configurable"
          value: Literal[107,111] value=true raw="true"
        properties[1]: Property[114,189] method kind="init"
          key: Identifier[114,117] name="get"
          value: FunctionExpression[117,189]
            body: BlockStatement[120,189]
              body[0]: ExpressionStatement[124,174]
                expression: CallExpression[124,173]
                  callee: MemberExpression[124,146]
                    object: MemberExpression[124,141]
                      object: Identifier[124,134] name="globalThis"
                      property: Identifier[135,141] name="events"
                    property: Identifier[142,146] name="push"
                  arguments: BinaryExpression[147,172] operator="!=="
                    left: ThisExpression[147,151]
                    right: MemberExpression[156,172]
                      object: Identifier[156,162] name="Object"
                      property: Identifier[163,172] name="prototype"
              body[1]: ReturnStatement[177,186]
                argument: Literal[184,185] value=7 raw="7"
  body[3]: VariableDeclaration[194,212] kind="const"
    declarations: VariableDeclarator[200,211]
      id: Identifier[200,206] name="holder"
      init: ObjectExpression[209,211]
  body[4]: ExpressionStatement[213,229]
    expression: MemberExpression[213,228]
      object: Identifier[213,219] name="holder"
      property: Identifier[220,228] name="observed"
  body[5]: ExpressionStatement[230,263]
    expression: UnaryExpression[230,262] prefix operator="delete"
      argument: MemberExpression[237,262]
        object: MemberExpression[237,253]
          object: Identifier[237,243] name="Object"
          property: Identifier[244,253] name="prototype"
        property: Identifier[254,262] name="observed"
  body[6]: ExpressionStatement[264,305]
    expression: CallExpression[264,304]
      callee: MemberExpression[264,275]
        object: Identifier[264,271] name="console"
        property: Identifier[272,275] name="log"
      arguments: CallExpression[276,303]
        callee: MemberExpression[276,298]
          object: MemberExpression[276,293]
            object: Identifier[276,286] name="globalThis"
            property: Identifier[287,293] name="events"
          property: Identifier[294,298] name="join"
        arguments: Literal[299,302] value="|" raw="\"|\""
  body[7]: ExportNamedDeclaration[306,316]
```

## prints {"mode":"beautify"}: code

```
"use strict";
globalThis.events = [];
Object.defineProperty(
  Object.prototype,
  "observed",
  {
    configurable: true,
    get() {
      globalThis.events.push(this !== Object.prototype);
      return 7;
    },
  }
);
const holder = {};
holder.observed;
delete Object.prototype.observed;
console.log(globalThis.events.join("|"));
export {};
```

## prints {"mode":"minify"}: code

```
"use strict";globalThis.events=[];Object.defineProperty(Object.prototype,"observed",{configurable:true,get(){globalThis.events.push(this!==Object.prototype);return 7}});const holder={};holder.observed;delete Object.prototype.observed;console.log(globalThis.events.join("|"));export{};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true,"ecma":2020}: code

```
globalThis.events=[],Object.defineProperty(Object.prototype,"observed",{configurable:!0,get(){return globalThis.events.push(this!==Object.prototype),7}}),{}.observed,delete Object.prototype.observed,console.log(globalThis.events.join("|"));export{};
```

## prints {"mode":"copy"}: code

```
"use strict";
globalThis.events = [];
Object.defineProperty(Object.prototype, "observed", {
	configurable: true,
	get() {
		globalThis.events.push(this !== Object.prototype);
		return 7;
	}
});
const holder = {};
holder.observed;
delete Object.prototype.observed;
console.log(globalThis.events.join("|"));
export {};

```
