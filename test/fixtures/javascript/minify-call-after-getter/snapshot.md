## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] const[19,24] name[25,28] =[29,30] name[31,38] .[38,39] name[39,42] ;[42,43] const[44,49] name[50,60] =[61,62] name[63,69] .[69,70] name[70,94] ([94,95] name[95,102] ,[102,103] string[104,109|105,108]="log" )[109,110] ;[110,111] name[112,118] .[118,119] name[119,133] ([133,134] name[134,141] ,[141,142] string[143,148|144,147]="log" ,[148,149] {[150,151] name[153,165] :[165,166] true[167,171] ,[171,172] name[174,177] ([177,178] )[178,179] {[180,181] name[184,190] .[190,191] name[191,195] ([195,196] string[196,204|197,203]="callee" )[204,205] ;[205,206] return[209,215] ([216,217] name[217,222] )[222,223] =>[224,226] name[227,233] .[233,234] name[234,238] ([238,239] name[239,244] )[244,245] ;[245,246] }[248,249] }[250,251] )[251,252] ;[252,253] name[254,260] .[260,261] name[261,275] ([275,276] name[276,282] .[282,283] name[283,292] ,[292,293] string[294,319|295,318]="conditionalFixtureValue" ,[319,320] {[321,322] name[324,336] :[336,337] true[338,342] ,[342,343] name[345,348] ([348,349] )[349,350] {[351,352] name[355,361] .[361,362] name[362,366] ([366,367] string[367,373|368,372]="test" )[373,374] ;[374,375] return[378,384] true[385,389] ;[389,390] }[392,393] }[394,395] )[395,396] ;[396,397] if[398,400] ([401,402] ([402,403] num[403,404] )[404,405] .[405,406] name[406,429] )[429,430] name[431,438] .[438,439] name[439,442] ([442,443] string[443,448|444,447]="yes" )[448,449] ;[449,450] else[451,455] name[456,463] .[463,464] name[464,467] ([467,468] string[468,472|469,471]="no" )[472,473] ;[473,474] delete[475,481] name[482,488] .[488,489] name[489,498] .[498,499] name[499,522] ;[522,523] name[524,530] .[530,531] name[531,545] ([545,546] name[546,553] ,[553,554] string[555,560|556,559]="log" ,[560,561] name[562,572] )[572,573] ;[573,574] name[575,578] ([578,579] name[579,585] .[585,586] name[586,590] ([590,591] string[591,594|592,593]="," )[594,595] )[595,596] ;[596,597] end=598
```

## parses: tree

```
Program[0,598] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: VariableDeclaration[19,43] kind="const"
    declarations: VariableDeclarator[25,42]
      id: Identifier[25,28] name="log"
      init: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
  body[2]: VariableDeclaration[44,111] kind="const"
    declarations: VariableDeclarator[50,110]
      id: Identifier[50,60] name="descriptor"
      init: CallExpression[63,110]
        callee: MemberExpression[63,94]
          object: Identifier[63,69] name="Object"
          property: Identifier[70,94] name="getOwnPropertyDescriptor"
        arguments[0]: Identifier[95,102] name="console"
        arguments[1]: Literal[104,109] value="log" raw="\"log\""
  body[3]: ExpressionStatement[112,253]
    expression: CallExpression[112,252]
      callee: MemberExpression[112,133]
        object: Identifier[112,118] name="Object"
        property: Identifier[119,133] name="defineProperty"
      arguments[0]: Identifier[134,141] name="console"
      arguments[1]: Literal[143,148] value="log" raw="\"log\""
      arguments[2]: ObjectExpression[150,251]
        properties[0]: Property[153,171] kind="init"
          key: Identifier[153,165] name="configurable"
          value: Literal[167,171] value=true raw="true"
        properties[1]: Property[174,249] method kind="init"
          key: Identifier[174,177] name="get"
          value: FunctionExpression[177,249]
            body: BlockStatement[180,249]
              body[0]: ExpressionStatement[184,206]
                expression: CallExpression[184,205]
                  callee: MemberExpression[184,195]
                    object: Identifier[184,190] name="events"
                    property: Identifier[191,195] name="push"
                  arguments: Literal[196,204] value="callee" raw="\"callee\""
              body[1]: ReturnStatement[209,246]
                argument: ArrowFunctionExpression[216,245] expression
                  params: Identifier[217,222] name="value"
                  body: CallExpression[227,245]
                    callee: MemberExpression[227,238]
                      object: Identifier[227,233] name="events"
                      property: Identifier[234,238] name="push"
                    arguments: Identifier[239,244] name="value"
  body[4]: ExpressionStatement[254,397]
    expression: CallExpression[254,396]
      callee: MemberExpression[254,275]
        object: Identifier[254,260] name="Object"
        property: Identifier[261,275] name="defineProperty"
      arguments[0]: MemberExpression[276,292]
        object: Identifier[276,282] name="Number"
        property: Identifier[283,292] name="prototype"
      arguments[1]: Literal[294,319] value="conditionalFixtureValue" raw="\"conditionalFixtureValue\""
      arguments[2]: ObjectExpression[321,395]
        properties[0]: Property[324,342] kind="init"
          key: Identifier[324,336] name="configurable"
          value: Literal[338,342] value=true raw="true"
        properties[1]: Property[345,393] method kind="init"
          key: Identifier[345,348] name="get"
          value: FunctionExpression[348,393]
            body: BlockStatement[351,393]
              body[0]: ExpressionStatement[355,375]
                expression: CallExpression[355,374]
                  callee: MemberExpression[355,366]
                    object: Identifier[355,361] name="events"
                    property: Identifier[362,366] name="push"
                  arguments: Literal[367,373] value="test" raw="\"test\""
              body[1]: ReturnStatement[378,390]
                argument: Literal[385,389] value=true raw="true"
  body[5]: IfStatement[398,474]
    test: MemberExpression[402,429]
      object: Literal[403,404] value=1 raw="1"
      property: Identifier[406,429] name="conditionalFixtureValue"
    consequent: ExpressionStatement[431,450]
      expression: CallExpression[431,449]
        callee: MemberExpression[431,442]
          object: Identifier[431,438] name="console"
          property: Identifier[439,442] name="log"
        arguments: Literal[443,448] value="yes" raw="\"yes\""
    alternate: ExpressionStatement[456,474]
      expression: CallExpression[456,473]
        callee: MemberExpression[456,467]
          object: Identifier[456,463] name="console"
          property: Identifier[464,467] name="log"
        arguments: Literal[468,472] value="no" raw="\"no\""
  body[6]: ExpressionStatement[475,523]
    expression: UnaryExpression[475,522] prefix operator="delete"
      argument: MemberExpression[482,522]
        object: MemberExpression[482,498]
          object: Identifier[482,488] name="Number"
          property: Identifier[489,498] name="prototype"
        property: Identifier[499,522] name="conditionalFixtureValue"
  body[7]: ExpressionStatement[524,574]
    expression: CallExpression[524,573]
      callee: MemberExpression[524,545]
        object: Identifier[524,530] name="Object"
        property: Identifier[531,545] name="defineProperty"
      arguments[0]: Identifier[546,553] name="console"
      arguments[1]: Literal[555,560] value="log" raw="\"log\""
      arguments[2]: Identifier[562,572] name="descriptor"
  body[8]: ExpressionStatement[575,597]
    expression: CallExpression[575,596]
      callee: Identifier[575,578] name="log"
      arguments: CallExpression[579,595]
        callee: MemberExpression[579,590]
          object: Identifier[579,585] name="events"
          property: Identifier[586,590] name="join"
        arguments: Literal[591,594] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
const log = console.log;
const descriptor = Object.getOwnPropertyDescriptor(console, "log");
Object.defineProperty(
  console,
  "log",
  {
    configurable: true,
    get() {
      events.push("callee");
      return (value) => events.push(value);
    },
  }
);
Object.defineProperty(
  Number.prototype,
  "conditionalFixtureValue",
  {
    configurable: true,
    get() {
      events.push("test");
      return true;
    },
  }
);
if (1..conditionalFixtureValue) console.log("yes"); else console.log("no");
delete Number.prototype.conditionalFixtureValue;
Object.defineProperty(console, "log", descriptor);
log(events.join(","));
```

## prints {"mode":"minify"}: code

```
const events=[];const log=console.log;const descriptor=Object.getOwnPropertyDescriptor(console,"log");Object.defineProperty(console,"log",{configurable:true,get(){events.push("callee");return value=>events.push(value)}});Object.defineProperty(Number.prototype,"conditionalFixtureValue",{configurable:true,get(){events.push("test");return true}});if(1..conditionalFixtureValue)console.log("yes");else console.log("no");delete Number.prototype.conditionalFixtureValue;Object.defineProperty(console,"log",descriptor);log(events.join(","));
```

## prints {"mode":"minify","compress":{"pure_getters":"strict"},"mangle":false}: code

```
const events=[],log=console.log,descriptor=Object.getOwnPropertyDescriptor(console,"log");Object.defineProperty(console,"log",{configurable:!0,get(){return events.push("callee"),value=>events.push(value)}});Object.defineProperty(Number.prototype,"conditionalFixtureValue",{configurable:!0,get(){return events.push("test"),!0}});1..conditionalFixtureValue?console.log("yes"):console.log("no");delete Number.prototype.conditionalFixtureValue;Object.defineProperty(console,"log",descriptor);log(events.join(","));
```

## prints {"mode":"copy"}: code

```
const events = [];
const log = console.log;
const descriptor = Object.getOwnPropertyDescriptor(console, "log");
Object.defineProperty(console, "log", {
	configurable: true,
	get() {
		events.push("callee");
		return (value) => events.push(value);
	}
});
Object.defineProperty(Number.prototype, "conditionalFixtureValue", {
	configurable: true,
	get() {
		events.push("test");
		return true;
	}
});
if ((1).conditionalFixtureValue) console.log("yes");
else console.log("no");
delete Number.prototype.conditionalFixtureValue;
Object.defineProperty(console, "log", descriptor);
log(events.join(","));

```
