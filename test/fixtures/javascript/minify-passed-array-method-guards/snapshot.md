## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[19,27] name[28,31] ([31,32] name[32,37] )[37,38] {[39,40] name[42,48] .[48,49] name[49,53] ([53,54] name[54,59] .[59,60] name[60,64] ([64,65] )[65,66] .[66,67] name[67,71] ([71,72] string[72,75|73,74]="," )[75,76] )[76,77] ;[77,78] }[79,80] name[81,84] ([84,85] {[85,86] name[87,91] ([91,92] )[92,93] {[94,95] name[96,102] .[102,103] name[103,107] ([107,108] string[108,116|109,115]="method" )[116,117] ;[117,118] return[119,125] [[126,127] string[127,135|128,134]="passed" ][135,136] ;[136,137] }[138,139] }[140,141] )[141,142] ;[142,143] name[144,150] .[150,151] name[151,155] ([155,156] {[156,157] name[158,162] ([162,163] )[163,164] {[165,166] return[167,173] [[174,175] string[175,183|176,182]="direct" ][183,184] ;[184,185] }[186,187] }[188,189] .[189,190] name[190,194] ([194,195] )[195,196] .[196,197] name[197,201] ([201,202] string[202,205|203,204]="," )[205,206] )[206,207] ;[207,208] const[209,214] name[215,220] =[221,222] {[223,224] name[226,231] :[231,232] string[233,243|234,242]="receiver" ,[243,244] name[246,250] ([250,251] )[251,252] {[253,254] return[255,261] [[262,263] this[263,267] .[267,268] name[268,273] ][273,274] ;[274,275] }[276,277] }[278,279] ;[279,280] name[281,284] ([284,285] name[285,290] )[290,291] ;[291,292] name[293,300] .[300,301] name[301,304] ([304,305] name[305,311] .[311,312] name[312,316] ([316,317] string[317,320|318,319]="|" )[320,321] )[321,322] ;[322,323] end=324
```

## parses: tree

```
Program[0,324] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[19,80]
    id: Identifier[28,31] name="use"
    params: Identifier[32,37] name="value"
    body: BlockStatement[39,80]
      body: ExpressionStatement[42,78]
        expression: CallExpression[42,77]
          callee: MemberExpression[42,53]
            object: Identifier[42,48] name="events"
            property: Identifier[49,53] name="push"
          arguments: CallExpression[54,76]
            callee: MemberExpression[54,71]
              object: CallExpression[54,66]
                callee: MemberExpression[54,64]
                  object: Identifier[54,59] name="value"
                  property: Identifier[60,64] name="keys"
              property: Identifier[67,71] name="join"
            arguments: Literal[72,75] value="," raw="\",\""
  body[2]: ExpressionStatement[81,143]
    expression: CallExpression[81,142]
      callee: Identifier[81,84] name="use"
      arguments: ObjectExpression[85,141]
        properties: Property[87,139] method kind="init"
          key: Identifier[87,91] name="keys"
          value: FunctionExpression[91,139]
            body: BlockStatement[94,139]
              body[0]: ExpressionStatement[96,118]
                expression: CallExpression[96,117]
                  callee: MemberExpression[96,107]
                    object: Identifier[96,102] name="events"
                    property: Identifier[103,107] name="push"
                  arguments: Literal[108,116] value="method" raw="\"method\""
              body[1]: ReturnStatement[119,137]
                argument: ArrayExpression[126,136]
                  elements: Literal[127,135] value="passed" raw="\"passed\""
  body[3]: ExpressionStatement[144,208]
    expression: CallExpression[144,207]
      callee: MemberExpression[144,155]
        object: Identifier[144,150] name="events"
        property: Identifier[151,155] name="push"
      arguments: CallExpression[156,206]
        callee: MemberExpression[156,201]
          object: CallExpression[156,196]
            callee: MemberExpression[156,194]
              object: ObjectExpression[156,189]
                properties: Property[158,187] method kind="init"
                  key: Identifier[158,162] name="keys"
                  value: FunctionExpression[162,187]
                    body: BlockStatement[165,187]
                      body: ReturnStatement[167,185]
                        argument: ArrayExpression[174,184]
                          elements: Literal[175,183] value="direct" raw="\"direct\""
              property: Identifier[190,194] name="keys"
          property: Identifier[197,201] name="join"
        arguments: Literal[202,205] value="," raw="\",\""
  body[4]: VariableDeclaration[209,280] kind="const"
    declarations: VariableDeclarator[215,279]
      id: Identifier[215,220] name="value"
      init: ObjectExpression[223,279]
        properties[0]: Property[226,243] kind="init"
          key: Identifier[226,231] name="value"
          value: Literal[233,243] value="receiver" raw="\"receiver\""
        properties[1]: Property[246,277] method kind="init"
          key: Identifier[246,250] name="keys"
          value: FunctionExpression[250,277]
            body: BlockStatement[253,277]
              body: ReturnStatement[255,275]
                argument: ArrayExpression[262,274]
                  elements: MemberExpression[263,273]
                    object: ThisExpression[263,267]
                    property: Identifier[268,273] name="value"
  body[5]: ExpressionStatement[281,292]
    expression: CallExpression[281,291]
      callee: Identifier[281,284] name="use"
      arguments: Identifier[285,290] name="value"
  body[6]: ExpressionStatement[293,323]
    expression: CallExpression[293,322]
      callee: MemberExpression[293,304]
        object: Identifier[293,300] name="console"
        property: Identifier[301,304] name="log"
      arguments: CallExpression[305,321]
        callee: MemberExpression[305,316]
          object: Identifier[305,311] name="events"
          property: Identifier[312,316] name="join"
        arguments: Literal[317,320] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
function use(value) {
  events.push(value.keys().join(","));
}
use({
  keys() {
    events.push("method");
    return ["passed"];
  },
});
events.push(
  {
    keys() {
      return ["direct"];
    },
  }.keys()
    .join(",")
);
const value = {
  value: "receiver",
  keys() {
    return [this.value];
  },
};
use(value);
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
const events=[];function use(value){events.push(value.keys().join(","))}use({keys(){events.push("method");return["passed"]}});events.push({keys(){return["direct"]}}.keys().join(","));const value={value:"receiver",keys(){return[this.value]}};use(value);console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
const events=[];function use(value){events.push(value.keys().join(`,`))}use({keys(){events.push(`method`);return[`passed`]}}),events.push([`direct`].join(`,`));const value={value:`receiver`,keys(){return[this.value]}};use(value),console.log(events.join(`|`));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true},"mangle":false,"ecma":2020}: code

```
const events=[];function use(value){events.push(value.keys().join(`,`))}use({keys:()=>(events.push(`method`),[`passed`])}),events.push([`direct`].join(`,`));const value={value:`receiver`,keys(){return[this.value]}};use(value),console.log(events.join(`|`));
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
const events=[];function use(value){events.push(value.keys().join(","))}use({keys(){events.push("method");return["passed"]}});events.push({keys(){return["direct"]}}.keys().join(","));const value={value:"receiver",keys(){return[this.value]}};use(value);console.log(events.join("|"));
```

## prints {"mode":"copy"}: code

```
const events = [];
function use(value) {
	events.push(value.keys().join(","));
}
use({ keys() { events.push("method"); return ["passed"]; } });
events.push({ keys() { return ["direct"]; } }.keys().join(","));
const value = {
	value: "receiver",
	keys() { return [this.value]; }
};
use(value);
console.log(events.join("|"));

```
