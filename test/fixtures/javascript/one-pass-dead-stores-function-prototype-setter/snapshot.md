## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,122|77,122|75,77]// var[123,126] name[127,131] =[132,133] num[134,135] ;[135,136] name[137,143] .[143,144] name[144,158] ([158,159] name[159,167] .[167,168] name[168,177] ,[177,178] string[179,182|180,181]="y" ,[182,183] {[184,185] name[187,190] ([190,191] name[191,196] )[196,197] {[198,199] name[202,206] _=[207,209] name[210,215] ;[215,216] }[218,219] ,[219,220] name[222,234] :[234,235] true[236,240] }[241,242] )[242,243] ;[243,244] ([245,246] function[246,254] ([255,256] )[256,257] {[258,259] }[259,260] )[260,261] .[261,262] name[262,263] =[264,265] num[266,267] ;[267,268] ([269,270] ([270,271] )[271,272] =>[273,275] num[276,277] )[277,278] .[278,279] name[279,280] =[281,282] num[283,284] ;[284,285] name[286,292] .[292,293] name[293,307] ([307,308] name[308,316] [[316,317] string[317,328|318,327]="prototype" ][328,329] ,[329,330] string[331,334|332,333]="z" ,[334,335] {[336,337] name[339,342] ([342,343] name[343,348] )[348,349] {[350,351] name[354,358] _=[359,361] name[362,367] ;[367,368] }[370,371] ,[371,372] name[374,386] :[386,387] true[388,392] }[393,394] )[394,395] ;[395,396] ([397,398] function[398,406] ([407,408] )[408,409] {[410,411] }[411,412] )[412,413] .[413,414] name[414,415] =[416,417] num[418,419] ;[419,420] name[421,428] .[428,429] name[429,432] ([432,433] name[433,437] )[437,438] ;[438,439] delete[440,446] name[447,455] .[455,456] name[456,465] .[465,466] name[466,467] ;[467,468] delete[469,475] name[476,484] .[484,485] name[485,494] .[494,495] name[495,496] ;[496,497] end=498
```

## parses: tree

```
Program[0,498] sourceType="module"
  body[0]: VariableDeclaration[123,136] kind="var"
    declarations: VariableDeclarator[127,135]
      id: Identifier[127,131] name="hits"
      init: Literal[134,135] value=0 raw="0"
  body[1]: ExpressionStatement[137,244]
    expression: CallExpression[137,243]
      callee: MemberExpression[137,158]
        object: Identifier[137,143] name="Object"
        property: Identifier[144,158] name="defineProperty"
      arguments[0]: MemberExpression[159,177]
        object: Identifier[159,167] name="Function"
        property: Identifier[168,177] name="prototype"
      arguments[1]: Literal[179,182] value="y" raw="\"y\""
      arguments[2]: ObjectExpression[184,242]
        properties[0]: Property[187,219] method kind="init"
          key: Identifier[187,190] name="set"
          value: FunctionExpression[190,219]
            params: Identifier[191,196] name="value"
            body: BlockStatement[198,219]
              body: ExpressionStatement[202,216]
                expression: AssignmentExpression[202,215] operator="+="
                  left: Identifier[202,206] name="hits"
                  right: Identifier[210,215] name="value"
        properties[1]: Property[222,240] kind="init"
          key: Identifier[222,234] name="configurable"
          value: Literal[236,240] value=true raw="true"
  body[2]: ExpressionStatement[245,268]
    expression: AssignmentExpression[245,267] operator="="
      left: MemberExpression[245,263]
        object: FunctionExpression[246,260]
          body: BlockStatement[258,260]
        property: Identifier[262,263] name="y"
      right: Literal[266,267] value=2 raw="2"
  body[3]: ExpressionStatement[269,285]
    expression: AssignmentExpression[269,284] operator="="
      left: MemberExpression[269,280]
        object: ArrowFunctionExpression[270,277] expression
          body: Literal[276,277] value=0 raw="0"
        property: Identifier[279,280] name="y"
      right: Literal[283,284] value=3 raw="3"
  body[4]: ExpressionStatement[286,396]
    expression: CallExpression[286,395]
      callee: MemberExpression[286,307]
        object: Identifier[286,292] name="Object"
        property: Identifier[293,307] name="defineProperty"
      arguments[0]: MemberExpression[308,329] computed
        object: Identifier[308,316] name="Function"
        property: Literal[317,328] value="prototype" raw="\"prototype\""
      arguments[1]: Literal[331,334] value="z" raw="\"z\""
      arguments[2]: ObjectExpression[336,394]
        properties[0]: Property[339,371] method kind="init"
          key: Identifier[339,342] name="set"
          value: FunctionExpression[342,371]
            params: Identifier[343,348] name="value"
            body: BlockStatement[350,371]
              body: ExpressionStatement[354,368]
                expression: AssignmentExpression[354,367] operator="+="
                  left: Identifier[354,358] name="hits"
                  right: Identifier[362,367] name="value"
        properties[1]: Property[374,392] kind="init"
          key: Identifier[374,386] name="configurable"
          value: Literal[388,392] value=true raw="true"
  body[5]: ExpressionStatement[397,420]
    expression: AssignmentExpression[397,419] operator="="
      left: MemberExpression[397,415]
        object: FunctionExpression[398,412]
          body: BlockStatement[410,412]
        property: Identifier[414,415] name="z"
      right: Literal[418,419] value=4 raw="4"
  body[6]: ExpressionStatement[421,439]
    expression: CallExpression[421,438]
      callee: MemberExpression[421,432]
        object: Identifier[421,428] name="console"
        property: Identifier[429,432] name="log"
      arguments: Identifier[433,437] name="hits"
  body[7]: ExpressionStatement[440,468]
    expression: UnaryExpression[440,467] prefix operator="delete"
      argument: MemberExpression[447,467]
        object: MemberExpression[447,465]
          object: Identifier[447,455] name="Function"
          property: Identifier[456,465] name="prototype"
        property: Identifier[466,467] name="y"
  body[8]: ExpressionStatement[469,497]
    expression: UnaryExpression[469,496] prefix operator="delete"
      argument: MemberExpression[476,496]
        object: MemberExpression[476,494]
          object: Identifier[476,484] name="Function"
          property: Identifier[485,494] name="prototype"
        property: Identifier[495,496] name="z"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
Object.defineProperty(
  Function.prototype,
  "y",
  {
    set(value) {
      hits += value;
    },
    configurable: true,
  }
);
(function () {}).y = 2;
(() => 0).y = 3;
Object.defineProperty(
  Function["prototype"],
  "z",
  {
    set(value) {
      hits += value;
    },
    configurable: true,
  }
);
(function () {}).z = 4;
console.log(hits);
delete Function.prototype.y;
delete Function.prototype.z;
```

## prints {"mode":"minify"}: code

```
var hits=0;Object.defineProperty(Function.prototype,"y",{set(value){hits+=value},configurable:true});(function(){}).y=2;(()=>0).y=3;Object.defineProperty(Function["prototype"],"z",{set(value){hits+=value},configurable:true});(function(){}).z=4;console.log(hits);delete Function.prototype.y;delete Function.prototype.z;
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var e=0;Object.defineProperty(Function.prototype,"y",{set(t){e+=t},configurable:!0}),function(){}.y=2,(()=>0).y=3,Object.defineProperty(Function.prototype,"z",{set(t){e+=t},configurable:!0}),function(){}.z=4,console.log(e),delete Function.prototype.y,delete Function.prototype.z;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hits=0;Object.defineProperty(Function.prototype,"y",{set(value){hits+=value},configurable:!0}),function(){}.y=2,(()=>0).y=3,Object.defineProperty(Function.prototype,"z",{set(value){hits+=value},configurable:!0}),function(){}.z=4,console.log(hits),delete Function.prototype.y,delete Function.prototype.z;
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var hits=0;Object.defineProperty(Function.prototype,"y",{set(value){hits+=value},configurable:!0}),function(){}.y=2,(()=>0).y=3,Object.defineProperty(Function.prototype,"z",{set(value){hits+=value},configurable:!0}),function(){}.z=4,console.log(hits),delete Function.prototype.y,delete Function.prototype.z;
```

## prints {"mode":"copy"}: code

```
// A setter the program puts on `Function.prototype` runs for a store on a
// fresh function or arrow, so the store stays.
var hits = 0;
Object.defineProperty(Function.prototype, "y", {
	set(value) {
		hits += value;
	},
	configurable: true
});
(function () {}).y = 2;
(() => 0).y = 3;
Object.defineProperty(Function["prototype"], "z", {
	set(value) {
		hits += value;
	},
	configurable: true
});
(function () {}).z = 4;
console.log(hits);
delete Function.prototype.y;
delete Function.prototype.z;

```
