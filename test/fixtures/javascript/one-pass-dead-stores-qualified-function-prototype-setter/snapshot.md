## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,137|80,137|78,80]// var[138,141] name[142,146] =[147,148] num[149,150] ;[150,151] name[152,158] .[158,159] name[159,173] ([173,174] name[174,184] .[184,185] name[185,193] .[193,194] name[194,203] ,[203,204] string[205,208|206,207]="x" ,[208,209] {[210,211] name[213,216] ([216,217] name[217,222] )[222,223] {[224,225] name[228,232] _=[233,235] name[236,241] ;[241,242] }[244,245] ,[245,246] name[248,260] :[260,261] true[262,266] }[267,268] )[268,269] ;[269,270] ([271,272] function[272,280] ([281,282] )[282,283] {[284,285] }[285,286] )[286,287] .[287,288] name[288,289] =[290,291] num[292,293] ;[293,294] ([295,296] ([296,297] )[297,298] =>[299,301] num[302,303] )[303,304] .[304,305] name[305,306] =[307,308] num[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,328] )[328,329] ;[329,330] delete[331,337] name[338,348] .[348,349] name[349,357] .[357,358] name[358,367] .[367,368] name[368,369] ;[369,370] end=371
```

## parses: tree

```
Program[0,371] sourceType="module"
  body[0]: VariableDeclaration[138,151] kind="var"
    declarations: VariableDeclarator[142,150]
      id: Identifier[142,146] name="hits"
      init: Literal[149,150] value=0 raw="0"
  body[1]: ExpressionStatement[152,270]
    expression: CallExpression[152,269]
      callee: MemberExpression[152,173]
        object: Identifier[152,158] name="Object"
        property: Identifier[159,173] name="defineProperty"
      arguments[0]: MemberExpression[174,203]
        object: MemberExpression[174,193]
          object: Identifier[174,184] name="globalThis"
          property: Identifier[185,193] name="Function"
        property: Identifier[194,203] name="prototype"
      arguments[1]: Literal[205,208] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[210,268]
        properties[0]: Property[213,245] method kind="init"
          key: Identifier[213,216] name="set"
          value: FunctionExpression[216,245]
            params: Identifier[217,222] name="value"
            body: BlockStatement[224,245]
              body: ExpressionStatement[228,242]
                expression: AssignmentExpression[228,241] operator="+="
                  left: Identifier[228,232] name="hits"
                  right: Identifier[236,241] name="value"
        properties[1]: Property[248,266] kind="init"
          key: Identifier[248,260] name="configurable"
          value: Literal[262,266] value=true raw="true"
  body[2]: ExpressionStatement[271,294]
    expression: AssignmentExpression[271,293] operator="="
      left: MemberExpression[271,289]
        object: FunctionExpression[272,286]
          body: BlockStatement[284,286]
        property: Identifier[288,289] name="x"
      right: Literal[292,293] value=1 raw="1"
  body[3]: ExpressionStatement[295,311]
    expression: AssignmentExpression[295,310] operator="="
      left: MemberExpression[295,306]
        object: ArrowFunctionExpression[296,303] expression
          body: Literal[302,303] value=0 raw="0"
        property: Identifier[305,306] name="x"
      right: Literal[309,310] value=2 raw="2"
  body[4]: ExpressionStatement[312,330]
    expression: CallExpression[312,329]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: Identifier[324,328] name="hits"
  body[5]: ExpressionStatement[331,370]
    expression: UnaryExpression[331,369] prefix operator="delete"
      argument: MemberExpression[338,369]
        object: MemberExpression[338,367]
          object: MemberExpression[338,357]
            object: Identifier[338,348] name="globalThis"
            property: Identifier[349,357] name="Function"
          property: Identifier[358,367] name="prototype"
        property: Identifier[368,369] name="x"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
Object.defineProperty(
  globalThis.Function.prototype,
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
delete globalThis.Function.prototype.x;
```

## prints {"mode":"minify"}: code

```
var hits=0;Object.defineProperty(globalThis.Function.prototype,"x",{set(value){hits+=value},configurable:true});(function(){}).x=1;(()=>0).x=2;console.log(hits);delete globalThis.Function.prototype.x;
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
// `Function.prototype` reached through the global object is the same one, so
// a setter put on it runs for a store on a fresh function.
var hits = 0;
Object.defineProperty(globalThis.Function.prototype, "x", {
	set(value) {
		hits += value;
	},
	configurable: true
});
(function () {}).x = 1;
(() => 0).x = 2;
console.log(hits);
delete globalThis.Function.prototype.x;

```
