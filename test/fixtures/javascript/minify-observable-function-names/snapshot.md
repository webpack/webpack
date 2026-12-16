## tokenizes: tokens

```
name[0,10] .[10,11] name[11,27] =[28,29] function[30,38] ([39,40] name[40,48] )[48,49] {[50,51] name[53,60] .[60,61] name[61,64] ([64,65] name[65,73] .[73,74] name[74,78] )[78,79] ;[79,80] }[81,82] ;[82,83] const[84,89] name[90,97] =[98,99] {[100,101] name[102,103] :[103,104] function[105,113] ([114,115] )[115,116] {[117,118] }[118,119] }[120,121] ;[121,122] name[123,133] .[133,134] name[134,150] ([150,151] name[151,158] .[158,159] name[159,160] )[160,161] ;[161,162] name[163,170] .[170,171] name[171,174] ([174,175] name[175,182] .[182,183] name[183,184] .[184,185] name[185,189] )[189,190] ;[190,191] name[192,199] .[199,200] name[200,203] ([203,204] name[204,211] .[211,212] name[212,217] .[217,218] name[218,222] ([222,223] name[223,230] )[230,231] .[231,232] name[232,236] )[236,237] ;[237,238] name[239,246] .[246,247] name[247,250] ([250,251] [[251,252] function[252,260] ([261,262] )[262,263] {[264,265] }[265,266] ][266,267] .[267,268] name[268,276] ([276,277] )[277,278] .[278,279] name[279,286] ([286,287] regexp[287,292|288,290|291,292]=/\s/g ,[292,293] string[294,296|295,295]="" )[296,297] )[297,298] ;[298,299] try[301,304] {[305,306] name[308,312] .[312,313] name[313,316] ([316,317] num[317,319]=2n ,[319,320] num[321,323]=3n )[323,324] ;[324,325] name[327,334] .[334,335] name[335,338] ([338,339] string[339,351|340,350]="unexpected" )[351,352] ;[352,353] }[354,355] catch[356,361] ([362,363] name[363,368] )[368,369] {[370,371] name[373,380] .[380,381] name[381,384] ([384,385] name[385,390] .[390,391] name[391,395] )[395,396] ;[396,397] }[398,399] end=400
```

## parses: tree

```
Program[0,400] sourceType="module"
  body[0]: ExpressionStatement[0,83]
    expression: AssignmentExpression[0,82] operator="="
      left: MemberExpression[0,27]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,27] name="reportMethodName"
      right: FunctionExpression[30,82]
        params: Identifier[40,48] name="callback"
        body: BlockStatement[50,82]
          body: ExpressionStatement[53,80]
            expression: CallExpression[53,79]
              callee: MemberExpression[53,64]
                object: Identifier[53,60] name="console"
                property: Identifier[61,64] name="log"
              arguments: MemberExpression[65,78]
                object: Identifier[65,73] name="callback"
                property: Identifier[74,78] name="name"
  body[1]: VariableDeclaration[84,122] kind="const"
    declarations: VariableDeclarator[90,121]
      id: Identifier[90,97] name="helpers"
      init: ObjectExpression[100,121]
        properties: Property[102,119] kind="init"
          key: Identifier[102,103] name="f"
          value: FunctionExpression[105,119]
            body: BlockStatement[117,119]
  body[2]: ExpressionStatement[123,162]
    expression: CallExpression[123,161]
      callee: MemberExpression[123,150]
        object: Identifier[123,133] name="globalThis"
        property: Identifier[134,150] name="reportMethodName"
      arguments: MemberExpression[151,160]
        object: Identifier[151,158] name="helpers"
        property: Identifier[159,160] name="f"
  body[3]: ExpressionStatement[163,191]
    expression: CallExpression[163,190]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments: MemberExpression[175,189]
        object: MemberExpression[175,184]
          object: Identifier[175,182] name="helpers"
          property: Identifier[183,184] name="f"
        property: Identifier[185,189] name="name"
  body[4]: ExpressionStatement[192,238]
    expression: CallExpression[192,237]
      callee: MemberExpression[192,203]
        object: Identifier[192,199] name="console"
        property: Identifier[200,203] name="log"
      arguments: MemberExpression[204,236]
        object: CallExpression[204,231]
          callee: MemberExpression[204,222]
            object: MemberExpression[204,217]
              object: Identifier[204,211] name="console"
              property: Identifier[212,217] name="error"
            property: Identifier[218,222] name="bind"
          arguments: Identifier[223,230] name="console"
        property: Identifier[232,236] name="name"
  body[5]: ExpressionStatement[239,299]
    expression: CallExpression[239,298]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments: CallExpression[251,297]
        callee: MemberExpression[251,286]
          object: CallExpression[251,278]
            callee: MemberExpression[251,276]
              object: ArrayExpression[251,267]
                elements: FunctionExpression[252,266]
                  body: BlockStatement[264,266]
              property: Identifier[268,276] name="toString"
          property: Identifier[279,286] name="replace"
        arguments[0]: Literal[287,292] raw="/\\s/g"
        arguments[1]: Literal[294,296] raw="\"\""
  body[6]: TryStatement[301,399]
    block: BlockStatement[305,355]
      body[0]: ExpressionStatement[308,325]
        expression: CallExpression[308,324]
          callee: MemberExpression[308,316]
            object: Identifier[308,312] name="Math"
            property: Identifier[313,316] name="pow"
          arguments[0]: Literal[317,319] value=2n raw="2n"
          arguments[1]: Literal[321,323] value=3n raw="3n"
      body[1]: ExpressionStatement[327,353]
        expression: CallExpression[327,352]
          callee: MemberExpression[327,338]
            object: Identifier[327,334] name="console"
            property: Identifier[335,338] name="log"
          arguments: Literal[339,351] value="unexpected" raw="\"unexpected\""
    handler: CatchClause[356,399]
      param: Identifier[363,368] name="error"
      body: BlockStatement[370,399]
        body: ExpressionStatement[373,397]
          expression: CallExpression[373,396]
            callee: MemberExpression[373,384]
              object: Identifier[373,380] name="console"
              property: Identifier[381,384] name="log"
            arguments: MemberExpression[385,395]
              object: Identifier[385,390] name="error"
              property: Identifier[391,395] name="name"
```

## prints {"mode":"beautify"}: code

```
globalThis.reportMethodName =
  function(callback) {
    console.log(callback.name);
  };
const helpers = { f: function() {} };
globalThis.reportMethodName(helpers.f);
console.log(helpers.f.name);
console.log(console.error.bind(console).name);
console.log([function() {}].toString().replace(/\s/g, ""));
try {
  Math.pow(2n, 3n);
  console.log("unexpected");
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
globalThis.reportMethodName=function(callback){console.log(callback.name)};const helpers={f:function(){}};globalThis.reportMethodName(helpers.f);console.log(helpers.f.name);console.log(console.error.bind(console).name);console.log([function(){}].toString().replace(/\s/g,""));try{Math.pow(2n,3n);console.log("unexpected")}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":false}: code

```
globalThis.reportMethodName=function(callback){console.log(callback.name)};const helpers={f:function(){}};globalThis.reportMethodName(helpers.f),console.log(helpers.f.name),console.log(console.error.bind(console).name),console.log([function(){}].toString().replace(/\s/g,""));try{Math.pow(2n,3n),console.log("unexpected")}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
globalThis.reportMethodName = function (callback) {
	console.log(callback.name);
};
const helpers = { f: function () {} };
globalThis.reportMethodName(helpers.f);
console.log(helpers.f.name);
console.log(console.error.bind(console).name);
console.log([function () {}].toString().replace(/\s/g, ""));

try {
	Math.pow(2n, 3n);
	console.log("unexpected");
} catch (error) {
	console.log(error.name);
}

```
