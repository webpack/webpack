## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,132|75,132|73,75]// var[133,136] name[137,141] =[142,143] num[144,145] ;[145,146] name[147,153] .[153,154] name[154,168] ([168,169] name[169,179] .[179,180] name[180,188] [[188,189] string[189,200|190,199]="prototype" ][200,201] ,[201,202] string[203,206|204,205]="x" ,[206,207] {[208,209] name[211,214] ([214,215] name[215,220] )[220,221] {[222,223] name[226,230] _=[231,233] name[234,239] ;[239,240] }[242,243] ,[243,244] name[246,258] :[258,259] true[260,264] }[265,266] )[266,267] ;[267,268] ([269,270] function[270,278] ([279,280] )[280,281] {[282,283] }[283,284] )[284,285] .[285,286] name[286,287] =[288,289] num[290,291] ;[291,292] ([293,294] ([294,295] )[295,296] =>[297,299] num[300,301] )[301,302] .[302,303] name[303,304] =[305,306] num[307,308] ;[308,309] name[310,317] .[317,318] name[318,321] ([321,322] name[322,326] )[326,327] ;[327,328] delete[329,335] name[336,346] .[346,347] name[347,355] [[355,356] string[356,367|357,366]="prototype" ][367,368] .[368,369] name[369,370] ;[370,371] end=372
```

## parses: tree

```
Program[0,372] sourceType="module"
  body[0]: VariableDeclaration[133,146] kind="var"
    declarations: VariableDeclarator[137,145]
      id: Identifier[137,141] name="hits"
      init: Literal[144,145] value=0 raw="0"
  body[1]: ExpressionStatement[147,268]
    expression: CallExpression[147,267]
      callee: MemberExpression[147,168]
        object: Identifier[147,153] name="Object"
        property: Identifier[154,168] name="defineProperty"
      arguments[0]: MemberExpression[169,201] computed
        object: MemberExpression[169,188]
          object: Identifier[169,179] name="globalThis"
          property: Identifier[180,188] name="Function"
        property: Literal[189,200] value="prototype" raw="\"prototype\""
      arguments[1]: Literal[203,206] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[208,266]
        properties[0]: Property[211,243] method kind="init"
          key: Identifier[211,214] name="set"
          value: FunctionExpression[214,243]
            params: Identifier[215,220] name="value"
            body: BlockStatement[222,243]
              body: ExpressionStatement[226,240]
                expression: AssignmentExpression[226,239] operator="+="
                  left: Identifier[226,230] name="hits"
                  right: Identifier[234,239] name="value"
        properties[1]: Property[246,264] kind="init"
          key: Identifier[246,258] name="configurable"
          value: Literal[260,264] value=true raw="true"
  body[2]: ExpressionStatement[269,292]
    expression: AssignmentExpression[269,291] operator="="
      left: MemberExpression[269,287]
        object: FunctionExpression[270,284]
          body: BlockStatement[282,284]
        property: Identifier[286,287] name="x"
      right: Literal[290,291] value=1 raw="1"
  body[3]: ExpressionStatement[293,309]
    expression: AssignmentExpression[293,308] operator="="
      left: MemberExpression[293,304]
        object: ArrowFunctionExpression[294,301] expression
          body: Literal[300,301] value=0 raw="0"
        property: Identifier[303,304] name="x"
      right: Literal[307,308] value=2 raw="2"
  body[4]: ExpressionStatement[310,328]
    expression: CallExpression[310,327]
      callee: MemberExpression[310,321]
        object: Identifier[310,317] name="console"
        property: Identifier[318,321] name="log"
      arguments: Identifier[322,326] name="hits"
  body[5]: ExpressionStatement[329,371]
    expression: UnaryExpression[329,370] prefix operator="delete"
      argument: MemberExpression[336,370]
        object: MemberExpression[336,368] computed
          object: MemberExpression[336,355]
            object: Identifier[336,346] name="globalThis"
            property: Identifier[347,355] name="Function"
          property: Literal[356,367] value="prototype" raw="\"prototype\""
        property: Identifier[369,370] name="x"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
Object.defineProperty(
  globalThis.Function["prototype"],
  "x",
  {
    set(value) {
      hits += value;
    },
    configurable: true,
  }
);
(function () {}).x = 1;
(() => 0).x = 2;
console.log(hits);
delete globalThis.Function["prototype"].x;
```

## prints {"mode":"minify"}: code

```
var hits=0;Object.defineProperty(globalThis.Function["prototype"],"x",{set(value){hits+=value},configurable:true});(function(){}).x=1;(()=>0).x=2;console.log(hits);delete globalThis.Function["prototype"].x;
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var e=0;Object.defineProperty(globalThis.Function.prototype,"x",{set(t){e+=t},configurable:!0}),function(){}.x=1,(()=>0).x=2,console.log(e),delete globalThis.Function.prototype.x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hits=0;Object.defineProperty(globalThis.Function.prototype,"x",{set(value){hits+=value},configurable:!0}),function(){}.x=1,(()=>0).x=2,console.log(hits),delete globalThis.Function.prototype.x;
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var hits=0;Object.defineProperty(globalThis.Function.prototype,"x",{set(value){hits+=value},configurable:!0}),function(){}.x=1,(()=>0).x=2,console.log(hits),delete globalThis.Function.prototype.x;
```

## prints {"mode":"copy"}: code

```
// `Function["prototype"]` through the global object is the same one, so
// a setter put on it runs for a store on a fresh function.
var hits = 0;
Object.defineProperty(globalThis.Function["prototype"], "x", {
	set(value) {
		hits += value;
	},
	configurable: true
});
(function () {}).x = 1;
(() => 0).x = 2;
console.log(hits);
delete globalThis.Function["prototype"].x;

```
