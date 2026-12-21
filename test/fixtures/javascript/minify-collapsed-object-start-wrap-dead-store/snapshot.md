## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,24] .[24,25] name[25,31] =[32,33] [[34,35] ][35,36] ;[36,37] name[38,44] .[44,45] name[45,59] ([59,60] name[60,66] .[66,67] name[67,76] ,[76,77] string[78,88|79,87]="observed" ,[88,89] {[90,91] name[93,105] :[105,106] true[107,111] ,[111,112] name[114,117] ([117,118] )[118,119] {[120,121] name[124,134] .[134,135] name[135,141] .[141,142] name[142,146] ([146,147] this[147,151] ==/!=/===/!==[152,155] name[156,162] .[162,163] name[163,172] ,[172,173] name[174,183] [[183,184] num[184,185] ][185,186] )[186,187] ;[187,188] }[190,191] }[192,193] )[193,194] ;[194,195] const[196,201] name[202,208] =[209,210] {[211,212] }[212,213] ;[213,214] name[215,221] .[221,222] name[222,230] =[231,232] num[233,234] ;[234,235] delete[236,242] name[243,249] .[249,250] name[250,259] .[259,260] name[260,268] ;[268,269] name[270,277] .[277,278] name[278,281] ([281,282] name[282,292] .[292,293] name[293,299] .[299,300] name[300,304] ([304,305] string[305,308|306,307]="|" )[308,309] )[309,310] ;[310,311] export[312,318] {[319,320] }[320,321] ;[321,322] end=323
```

## parses: tree

```
Program[0,323] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,37]
    expression: AssignmentExpression[14,36] operator="="
      left: MemberExpression[14,31]
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,31] name="events"
      right: ArrayExpression[34,36]
  body[2]: ExpressionStatement[38,195]
    expression: CallExpression[38,194]
      callee: MemberExpression[38,59]
        object: Identifier[38,44] name="Object"
        property: Identifier[45,59] name="defineProperty"
      arguments[0]: MemberExpression[60,76]
        object: Identifier[60,66] name="Object"
        property: Identifier[67,76] name="prototype"
      arguments[1]: Literal[78,88] value="observed" raw="\"observed\""
      arguments[2]: ObjectExpression[90,193]
        properties[0]: Property[93,111] kind="init"
          key: Identifier[93,105] name="configurable"
          value: Literal[107,111] value=true raw="true"
        properties[1]: Property[114,191] method kind="init"
          key: Identifier[114,117] name="set"
          value: FunctionExpression[117,191]
            body: BlockStatement[120,191]
              body: ExpressionStatement[124,188]
                expression: CallExpression[124,187]
                  callee: MemberExpression[124,146]
                    object: MemberExpression[124,141]
                      object: Identifier[124,134] name="globalThis"
                      property: Identifier[135,141] name="events"
                    property: Identifier[142,146] name="push"
                  arguments[0]: BinaryExpression[147,172] operator="!=="
                    left: ThisExpression[147,151]
                    right: MemberExpression[156,172]
                      object: Identifier[156,162] name="Object"
                      property: Identifier[163,172] name="prototype"
                  arguments[1]: MemberExpression[174,186] computed
                    object: Identifier[174,183] name="arguments"
                    property: Literal[184,185] value=0 raw="0"
  body[3]: VariableDeclaration[196,214] kind="const"
    declarations: VariableDeclarator[202,213]
      id: Identifier[202,208] name="holder"
      init: ObjectExpression[211,213]
  body[4]: ExpressionStatement[215,235]
    expression: AssignmentExpression[215,234] operator="="
      left: MemberExpression[215,230]
        object: Identifier[215,221] name="holder"
        property: Identifier[222,230] name="observed"
      right: Literal[233,234] value=7 raw="7"
  body[5]: ExpressionStatement[236,269]
    expression: UnaryExpression[236,268] prefix operator="delete"
      argument: MemberExpression[243,268]
        object: MemberExpression[243,259]
          object: Identifier[243,249] name="Object"
          property: Identifier[250,259] name="prototype"
        property: Identifier[260,268] name="observed"
  body[6]: ExpressionStatement[270,311]
    expression: CallExpression[270,310]
      callee: MemberExpression[270,281]
        object: Identifier[270,277] name="console"
        property: Identifier[278,281] name="log"
      arguments: CallExpression[282,309]
        callee: MemberExpression[282,304]
          object: MemberExpression[282,299]
            object: Identifier[282,292] name="globalThis"
            property: Identifier[293,299] name="events"
          property: Identifier[300,304] name="join"
        arguments: Literal[305,308] value="|" raw="\"|\""
  body[7]: ExportNamedDeclaration[312,322]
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
    set() {
      globalThis.events.push(this !== Object.prototype, arguments[0]);
    },
  }
);
const holder = {};
holder.observed = 7;
delete Object.prototype.observed;
console.log(globalThis.events.join("|"));
export {};
```

## prints {"mode":"minify"}: code

```
"use strict";globalThis.events=[];Object.defineProperty(Object.prototype,"observed",{configurable:true,set(){globalThis.events.push(this!==Object.prototype,arguments[0])}});const holder={};holder.observed=7;delete Object.prototype.observed;console.log(globalThis.events.join("|"));export{};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true,"ecma":2020}: code

```
globalThis.events=[],Object.defineProperty(Object.prototype,"observed",{configurable:!0,set(){globalThis.events.push(this!==Object.prototype,arguments[0])}}),{}.observed=7,delete Object.prototype.observed,console.log(globalThis.events.join("|"));export{};
```

## prints {"mode":"copy"}: code

```
"use strict";
globalThis.events = [];
Object.defineProperty(Object.prototype, "observed", {
	configurable: true,
	set() {
		globalThis.events.push(this !== Object.prototype, arguments[0]);
	}
});
const holder = {};
holder.observed = 7;
delete Object.prototype.observed;
console.log(globalThis.events.join("|"));
export {};

```
