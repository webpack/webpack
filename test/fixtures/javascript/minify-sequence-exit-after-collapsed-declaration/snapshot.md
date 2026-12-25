## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,42] .[42,43] name[43,46] ([46,47] string[47,54|48,53]="first" )[54,55] ;[55,56] }[57,58] function[59,67] name[68,72] ([72,73] )[73,74] {[75,76] name[78,85] .[85,86] name[86,89] ([89,90] string[90,96|91,95]="next" )[96,97] ;[97,98] return[100,106] num[107,108] ;[108,109] }[110,111] function[112,120] name[121,128] ([128,129] name[129,134] )[134,135] {[136,137] name[139,146] .[146,147] name[147,150] ([150,151] name[151,156] )[156,157] ;[157,158] }[159,160] function[161,169] name[170,173] ([173,174] name[174,181] )[181,182] {[183,184] if[186,188] ([189,190] !/~[190,191] name[191,198] )[198,199] return[200,206] this[207,211] ;[211,212] name[214,219] ([219,220] )[220,221] ;[221,222] var[224,227] name[228,232] =[233,234] name[235,239] ([239,240] )[240,241] ;[241,242] name[244,251] ([251,252] name[252,256] )[256,257] ;[257,258] return[260,266] this[267,271] ;[271,272] }[273,274] var[275,278] name[279,285] =[286,287] {[288,289] name[290,293] :[293,294] name[295,298] }[299,300] ;[300,301] name[302,309] .[309,310] name[310,313] ([313,314] name[314,320] .[320,321] name[321,324] ([324,325] false[325,330] )[330,331] ==/!=/===/!==[332,335] name[336,342] ,[342,343] name[344,350] .[350,351] name[351,354] ([354,355] true[355,359] )[359,360] ==/!=/===/!==[361,364] name[365,371] )[371,372] ;[372,373] }[374,375] )[375,376] ([376,377] )[377,378] ;[378,379] end=380
```

## parses: tree

```
Program[0,380] sourceType="module"
  body: ExpressionStatement[0,379]
    expression: CallExpression[0,378]
      callee: FunctionExpression[1,375]
        body: BlockStatement[13,375]
          body[0]: FunctionDeclaration[15,58]
            id: Identifier[24,29] name="first"
            body: BlockStatement[32,58]
              body: ExpressionStatement[35,56]
                expression: CallExpression[35,55]
                  callee: MemberExpression[35,46]
                    object: Identifier[35,42] name="console"
                    property: Identifier[43,46] name="log"
                  arguments: Literal[47,54] value="first" raw="\"first\""
          body[1]: FunctionDeclaration[59,111]
            id: Identifier[68,72] name="next"
            body: BlockStatement[75,111]
              body[0]: ExpressionStatement[78,98]
                expression: CallExpression[78,97]
                  callee: MemberExpression[78,89]
                    object: Identifier[78,85] name="console"
                    property: Identifier[86,89] name="log"
                  arguments: Literal[90,96] value="next" raw="\"next\""
              body[1]: ReturnStatement[100,109]
                argument: Literal[107,108] value=1 raw="1"
          body[2]: FunctionDeclaration[112,160]
            id: Identifier[121,128] name="consume"
            params: Identifier[129,134] name="value"
            body: BlockStatement[136,160]
              body: ExpressionStatement[139,158]
                expression: CallExpression[139,157]
                  callee: MemberExpression[139,150]
                    object: Identifier[139,146] name="console"
                    property: Identifier[147,150] name="log"
                  arguments: Identifier[151,156] name="value"
          body[3]: FunctionDeclaration[161,274]
            id: Identifier[170,173] name="run"
            params: Identifier[174,181] name="enabled"
            body: BlockStatement[183,274]
              body[0]: IfStatement[186,212]
                test: UnaryExpression[190,198] prefix operator="!"
                  argument: Identifier[191,198] name="enabled"
                consequent: ReturnStatement[200,212]
                  argument: ThisExpression[207,211]
              body[1]: ExpressionStatement[214,222]
                expression: CallExpression[214,221]
                  callee: Identifier[214,219] name="first"
              body[2]: VariableDeclaration[224,242] kind="var"
                declarations: VariableDeclarator[228,241]
                  id: Identifier[228,232] name="item"
                  init: CallExpression[235,241]
                    callee: Identifier[235,239] name="next"
              body[3]: ExpressionStatement[244,258]
                expression: CallExpression[244,257]
                  callee: Identifier[244,251] name="consume"
                  arguments: Identifier[252,256] name="item"
              body[4]: ReturnStatement[260,272]
                argument: ThisExpression[267,271]
          body[4]: VariableDeclaration[275,301] kind="var"
            declarations: VariableDeclarator[279,300]
              id: Identifier[279,285] name="target"
              init: ObjectExpression[288,300]
                properties: Property[290,298] kind="init"
                  key: Identifier[290,293] name="run"
                  value: Identifier[295,298] name="run"
          body[5]: ExpressionStatement[302,373]
            expression: CallExpression[302,372]
              callee: MemberExpression[302,313]
                object: Identifier[302,309] name="console"
                property: Identifier[310,313] name="log"
              arguments[0]: BinaryExpression[314,342] operator="==="
                left: CallExpression[314,331]
                  callee: MemberExpression[314,324]
                    object: Identifier[314,320] name="target"
                    property: Identifier[321,324] name="run"
                  arguments: Literal[325,330] value=false raw="false"
                right: Identifier[336,342] name="target"
              arguments[1]: BinaryExpression[344,371] operator="==="
                left: CallExpression[344,360]
                  callee: MemberExpression[344,354]
                    object: Identifier[344,350] name="target"
                    property: Identifier[351,354] name="run"
                  arguments: Literal[355,359] value=true raw="true"
                right: Identifier[365,371] name="target"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function first() {
      console.log("first");
    }
    function next() {
      console.log("next");
      return 1;
    }
    function consume(value) {
      console.log(value);
    }
    function run(enabled) {
      if (!enabled) return this;
      first();
      var item = next();
      consume(item);
      return this;
    }
    var target = { run: run };
    console.log(target.run(false) === target, target.run(true) === target);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function first(){console.log("first")}function next(){console.log("next");return 1}function consume(value){console.log(value)}function run(enabled){if(!enabled)return this;first();var item=next();consume(item);return this}var target={run:run};console.log(target.run(false)===target,target.run(true)===target)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var target={run:function(enabled){if(!enabled)return this;return console.log("first"),function(value){console.log(value)}((console.log("next"),1)),this}};console.log(target.run(!1)===target,target.run(!0)===target)}();
```

## prints {"mode":"copy"}: code

```
(function () {
function first() {
	console.log("first");
}
function next() {
	console.log("next");
	return 1;
}
function consume(value) {
	console.log(value);
}
function run(enabled) {
	if (!enabled) return this;
	first();
	var item = next();
	consume(item);
	return this;
}
var target = { run: run };
console.log(target.run(false) === target, target.run(true) === target);
})();

```
