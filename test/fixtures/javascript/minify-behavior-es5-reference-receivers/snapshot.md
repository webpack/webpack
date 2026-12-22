## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,27] =[28,29] {[30,31] name[33,38] :[38,39] num[40,41] ,[41,42] name[44,47] name[48,52] ([52,53] )[53,54] {[55,56] name[59,65] .[65,66] name[66,70] ([70,71] string[71,76|72,75]="get" )[76,77] ;[77,78] return[81,87] function[88,96] ([97,98] name[98,103] )[103,104] {[105,106] string[110,122|111,121]="use strict" ;[122,123] name[127,133] .[133,134] name[134,138] ([138,139] this[139,143] ==/!=/===/!==[144,147] name[148,154] ?[155,156] string[157,165|158,164]="object" :[166,167] this[168,172] ==/!=/===/!==[173,176] name[177,186] ?[187,188] string[189,195|190,194]="none" :[196,197] string[198,205|199,204]="other" )[205,206] ;[206,207] return[211,217] name[218,223] +/-[224,225] ([226,227] this[227,231] ?[232,233] this[234,238] .[238,239] name[239,244] :[245,246] num[247,248] )[248,249] ;[249,250] }[253,254] ;[254,255] }[257,258] }[259,260] ;[260,261] function[262,270] name[271,279] ([279,280] )[280,281] {[282,283] name[284,290] .[290,291] name[291,295] ([295,296] string[296,306|297,305]="argument" )[306,307] ;[307,308] return[309,315] num[316,317] ;[317,318] }[319,320] name[321,328] .[328,329] name[329,332] ([332,333] name[333,339] .[339,340] name[340,344] ([344,345] name[345,353] ([353,354] )[354,355] )[355,356] )[356,357] ;[357,358] name[359,366] .[366,367] name[367,370] ([370,371] ([371,372] num[372,373] ,[373,374] name[375,381] .[381,382] name[382,386] )[386,387] ([387,388] name[388,396] ([396,397] )[397,398] )[398,399] )[399,400] ;[400,401] name[402,409] .[409,410] name[410,413] ([413,414] name[414,420] .[420,421] name[421,425] .[425,426] name[426,430] ([430,431] {[431,432] name[433,438] :[438,439] num[440,441] }[442,443] ,[443,444] name[445,453] ([453,454] )[454,455] )[455,456] )[456,457] ;[457,458] var[459,462] name[463,468] =[469,470] name[471,477] .[477,478] name[478,482] .[482,483] name[483,487] ([487,488] name[488,494] ,[494,495] num[496,497] )[497,498] ;[498,499] name[500,506] .[506,507] name[507,512] =[513,514] num[515,516] ;[516,517] name[518,525] .[525,526] name[526,529] ([529,530] name[530,535] ([535,536] )[536,537] ,[537,538] name[539,544] .[544,545] name[545,549] ([549,550] {[550,551] name[552,557] :[557,558] num[559,561] }[562,563] )[563,564] )[564,565] ;[565,566] name[567,574] .[574,575] name[575,578] ([578,579] name[579,585] .[585,586] name[586,590] ([590,591] string[591,594|592,593]="|" )[594,595] )[595,596] ;[596,597] end=598
```

## parses: tree

```
Program[0,598] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,261] kind="var"
    declarations: VariableDeclarator[21,260]
      id: Identifier[21,27] name="object"
      init: ObjectExpression[30,260]
        properties[0]: Property[33,41] kind="init"
          key: Identifier[33,38] name="value"
          value: Literal[40,41] value=4 raw="4"
        properties[1]: Property[44,258] kind="get"
          key: Identifier[48,52] name="read"
          value: FunctionExpression[52,258]
            body: BlockStatement[55,258]
              body[0]: ExpressionStatement[59,78]
                expression: CallExpression[59,77]
                  callee: MemberExpression[59,70]
                    object: Identifier[59,65] name="events"
                    property: Identifier[66,70] name="push"
                  arguments: Literal[71,76] value="get" raw="\"get\""
              body[1]: ReturnStatement[81,255]
                argument: FunctionExpression[88,254]
                  params: Identifier[98,103] name="other"
                  body: BlockStatement[105,254]
                    body[0]: ExpressionStatement[110,123] directive="use strict"
                      expression: Literal[110,122] value="use strict" raw="\"use strict\""
                    body[1]: ExpressionStatement[127,207]
                      expression: CallExpression[127,206]
                        callee: MemberExpression[127,138]
                          object: Identifier[127,133] name="events"
                          property: Identifier[134,138] name="push"
                        arguments: ConditionalExpression[139,205]
                          test: BinaryExpression[139,154] operator="==="
                            left: ThisExpression[139,143]
                            right: Identifier[148,154] name="object"
                          consequent: Literal[157,165] value="object" raw="\"object\""
                          alternate: ConditionalExpression[168,205]
                            test: BinaryExpression[168,186] operator="==="
                              left: ThisExpression[168,172]
                              right: Identifier[177,186] name="undefined"
                            consequent: Literal[189,195] value="none" raw="\"none\""
                            alternate: Literal[198,205] value="other" raw="\"other\""
                    body[2]: ReturnStatement[211,250]
                      argument: BinaryExpression[218,249] operator="+"
                        left: Identifier[218,223] name="other"
                        right: ConditionalExpression[227,248]
                          test: ThisExpression[227,231]
                          consequent: MemberExpression[234,244]
                            object: ThisExpression[234,238]
                            property: Identifier[239,244] name="value"
                          alternate: Literal[247,248] value=0 raw="0"
  body[2]: FunctionDeclaration[262,320]
    id: Identifier[271,279] name="argument"
    body: BlockStatement[282,320]
      body[0]: ExpressionStatement[284,308]
        expression: CallExpression[284,307]
          callee: MemberExpression[284,295]
            object: Identifier[284,290] name="events"
            property: Identifier[291,295] name="push"
          arguments: Literal[296,306] value="argument" raw="\"argument\""
      body[1]: ReturnStatement[309,318]
        argument: Literal[316,317] value=2 raw="2"
  body[3]: ExpressionStatement[321,358]
    expression: CallExpression[321,357]
      callee: MemberExpression[321,332]
        object: Identifier[321,328] name="console"
        property: Identifier[329,332] name="log"
      arguments: CallExpression[333,356]
        callee: MemberExpression[333,344]
          object: Identifier[333,339] name="object"
          property: Identifier[340,344] name="read"
        arguments: CallExpression[345,355]
          callee: Identifier[345,353] name="argument"
  body[4]: ExpressionStatement[359,401]
    expression: CallExpression[359,400]
      callee: MemberExpression[359,370]
        object: Identifier[359,366] name="console"
        property: Identifier[367,370] name="log"
      arguments: CallExpression[371,399]
        callee: SequenceExpression[372,386]
          expressions[0]: Literal[372,373] value=0 raw="0"
          expressions[1]: MemberExpression[375,386]
            object: Identifier[375,381] name="object"
            property: Identifier[382,386] name="read"
        arguments: CallExpression[388,398]
          callee: Identifier[388,396] name="argument"
  body[5]: ExpressionStatement[402,458]
    expression: CallExpression[402,457]
      callee: MemberExpression[402,413]
        object: Identifier[402,409] name="console"
        property: Identifier[410,413] name="log"
      arguments: CallExpression[414,456]
        callee: MemberExpression[414,430]
          object: MemberExpression[414,425]
            object: Identifier[414,420] name="object"
            property: Identifier[421,425] name="read"
          property: Identifier[426,430] name="call"
        arguments[0]: ObjectExpression[431,443]
          properties: Property[433,441] kind="init"
            key: Identifier[433,438] name="value"
            value: Literal[440,441] value=8 raw="8"
        arguments[1]: CallExpression[445,455]
          callee: Identifier[445,453] name="argument"
  body[6]: VariableDeclaration[459,499] kind="var"
    declarations: VariableDeclarator[463,498]
      id: Identifier[463,468] name="bound"
      init: CallExpression[471,498]
        callee: MemberExpression[471,487]
          object: MemberExpression[471,482]
            object: Identifier[471,477] name="object"
            property: Identifier[478,482] name="read"
          property: Identifier[483,487] name="bind"
        arguments[0]: Identifier[488,494] name="object"
        arguments[1]: Literal[496,497] value=3 raw="3"
  body[7]: ExpressionStatement[500,517]
    expression: AssignmentExpression[500,516] operator="="
      left: MemberExpression[500,512]
        object: Identifier[500,506] name="object"
        property: Identifier[507,512] name="value"
      right: Literal[515,516] value=5 raw="5"
  body[8]: ExpressionStatement[518,566]
    expression: CallExpression[518,565]
      callee: MemberExpression[518,529]
        object: Identifier[518,525] name="console"
        property: Identifier[526,529] name="log"
      arguments[0]: CallExpression[530,537]
        callee: Identifier[530,535] name="bound"
      arguments[1]: CallExpression[539,564]
        callee: MemberExpression[539,549]
          object: Identifier[539,544] name="bound"
          property: Identifier[545,549] name="call"
        arguments: ObjectExpression[550,563]
          properties: Property[552,561] kind="init"
            key: Identifier[552,557] name="value"
            value: Literal[559,561] value=20 raw="20"
  body[9]: ExpressionStatement[567,597]
    expression: CallExpression[567,596]
      callee: MemberExpression[567,578]
        object: Identifier[567,574] name="console"
        property: Identifier[575,578] name="log"
      arguments: CallExpression[579,595]
        callee: MemberExpression[579,590]
          object: Identifier[579,585] name="events"
          property: Identifier[586,590] name="join"
        arguments: Literal[591,594] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
var object = {
  value: 4,
  get read() {
    events.push("get");
    return function (other) {
      "use strict";
      events.push(
        this === object ? "object" : this === undefined ? "none" : "other"
      );
      return other + (this ? this.value : 0);
    };
  },
};
function argument() {
  events.push("argument");
  return 2;
}
console.log(object.read(argument()));
console.log((0, object.read)(argument()));
console.log(object.read.call({ value: 8 }, argument()));
var bound = object.read.bind(object, 3);
object.value = 5;
console.log(bound(), bound.call({ value: 20 }));
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];var object={value:4,get read(){events.push("get");return function(other){"use strict";events.push(this===object?"object":this===undefined?"none":"other");return other+(this?this.value:0)}}};function argument(){events.push("argument");return 2}console.log(object.read(argument()));console.log((0,object.read)(argument()));console.log(object.read.call({value:8},argument()));var bound=object.read.bind(object,3);object.value=5;console.log(bound(),bound.call({value:20}));console.log(events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var events=[];var object={value:4,get read(){events.push("get");return function(other){"use strict";events.push(this===object?"object":this===undefined?"none":"other");return other+(this?this.value:0)}}};function argument(){events.push("argument");return 2}console.log(object.read(argument()));console.log((0,object.read)(argument()));console.log(object.read.call({value:8},argument()));var bound=object.read.bind(object,3);object.value=5;console.log(bound(),bound.call({value:20}));console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var events=[],object={value:4,get read(){return events.push("get"),function(other){"use strict";return events.push(this===object?"object":this===void 0?"none":"other"),other+(this?this.value:0)}}};function argument(){return events.push("argument"),2}console.log(object.read(argument())),console.log((0,object.read)(argument())),console.log(object.read.call({value:8},argument()));var bound=object.read.bind(object,3);object.value=5,console.log(bound(),bound.call({value:20})),console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var e=[],t={value:4,get read(){return e.push("get"),function(o){"use strict";return e.push(this===t?"object":this===void 0?"none":"other"),o+(this?this.value:0)}}};function o(){return e.push("argument"),2}console.log(t.read(o())),console.log((0,t.read)(o())),console.log(t.read.call({value:8},o()));var n=t.read.bind(t,3);t.value=5,console.log(n(),n.call({value:20})),console.log(e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var events=[],object={value:4,get read(){return events.push("get"),function(other){"use strict";return events.push(this===object?"object":this===void 0?"none":"other"),other+(this?this.value:0)}}};function argument(){return events.push("argument"),2}console.log(object.read(argument())),console.log((0,object.read)(argument())),console.log(object.read.call({value:8},argument()));var bound=object.read.bind(object,3);object.value=5,console.log(bound(),bound.call({value:20})),console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var events=[],object={value:4,get read(){events.push("get")
return function(e){"use strict"
events.push(this===object?"object":this===void 0?"none":"other")
return e+(this?this.value:0)}}}
function argument(){events.push("argument")
return 2}console.log(object.read(argument()))
console.log((0,object.read)(argument()))
console.log(object.read.call({value:8},argument()))
var bound=object.read.bind(object,3)
object.value=5
console.log(bound(),bound.call({value:20}))
console.log(events.join("|"))

```

## prints {"mode":"copy"}: code

```
var events = [];
var object = {
	value: 4,
	get read() {
		events.push("get");
		return function (other) {
			"use strict";
			events.push(this === object ? "object" : this === undefined ? "none" : "other");
			return other + (this ? this.value : 0);
		};
	}
};
function argument() { events.push("argument"); return 2; }
console.log(object.read(argument()));
console.log((0, object.read)(argument()));
console.log(object.read.call({ value: 8 }, argument()));
var bound = object.read.bind(object, 3);
object.value = 5;
console.log(bound(), bound.call({ value: 20 }));
console.log(events.join("|"));

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false,"format":{"comments":"all"}}: code

```
var events=[],object={value:4,get read(){return events.push("get"),function(other){"use strict";return events.push(this===object?"object":this===void 0?"none":"other"),other+(this?this.value:0)}}};function argument(){return events.push("argument"),2}console.log(object.read(argument())),console.log((0,object.read)(argument())),console.log(object.read.call({value:8},argument()));var bound=object.read.bind(object,3);object.value=5,console.log(bound(),bound.call({value:20})),console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true,"format":{"comments":"all"}}: code

```
var events=[],object={value:4,get read(){return events.push("get"),function(other){return events.push(this===object?"object":this===void 0?"none":"other"),other+(this?this.value:0)}}};function argument(){return events.push("argument"),2}console.log(object.read(argument())),console.log((0,object.read)(argument())),console.log(object.read.call({value:8},argument()));var bound=object.read.bind(object,3);object.value=5,console.log(bound(),bound.call({value:20})),console.log(events.join("|"));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true}: code

```
var events=[],object={value:4,get read(){return events.push("get"),function(e){"use strict";return events.push(this===object?"object":this===void 0?"none":"other"),e+(this?this.value:0)}}};function argument(){return events.push("argument"),2}console.log(object.read(argument())),console.log((0,object.read)(argument())),console.log(object.read.call({value:8},argument()));var bound=object.read.bind(object,3);object.value=5,console.log(bound(),bound.call({value:20})),console.log(events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
var e=[],t={value:4,get read(){return e.push("get"),function(o){return e.push(this===t?"object":this===void 0?"none":"other"),o+(this?this.value:0)}}};function o(){return e.push("argument"),2}console.log(t.read(o())),console.log((0,t.read)(o())),console.log(t.read.call({value:8},o()));var n=t.read.bind(t,3);t.value=5,console.log(n(),n.call({value:20})),console.log(e.join("|"));
```
