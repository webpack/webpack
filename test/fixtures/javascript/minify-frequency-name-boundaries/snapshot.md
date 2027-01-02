## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,26] )[26,27] {[28,29] return[31,37] {[38,39] name[40,48] ,[48,49] name[50,55] :[55,56] name[57,65] ,[65,66] [[67,68] string[68,79|69,78]="__proto__" ][79,80] :[80,81] name[82,90] }[91,92] ;[92,93] }[94,95] function[96,104] name[105,111] ([111,112] name[112,120] )[120,121] {[122,123] return[125,131] name[132,136] ([136,137] string[137,147|138,146]="zzzzzzzz" )[147,148] ;[148,149] }[150,151] function[152,160] name[161,167] ([167,168] name[168,172] )[172,173] {[174,175] return[177,183] function[184,192] name[193,201] ([201,202] )[202,203] {[204,205] return[208,214] name[215,219] ;[219,220] }[222,223] ;[223,224] }[225,226] class[227,232] name[233,244] {[245,246] name[248,259] ([259,260] name[260,264] )[264,265] {[266,267] this[270,274] .[274,275] name[275,280] =[281,282] name[283,287] ;[287,288] }[290,291] }[292,293] name[294,301] .[301,302] name[302,305] ([305,306] name[308,312] .[312,313] name[313,322] ([322,323] name[323,331] ([331,332] num[332,333] )[333,334] )[334,335] ,[335,336] name[338,344] ([344,345] num[345,346] )[346,347] ,[347,348] name[350,356] ([356,357] num[357,358] )[358,359] ([359,360] )[360,361] ,[361,362] new[364,367] name[368,379] ([379,380] num[380,381] )[381,382] .[382,383] name[383,388] )[389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: FunctionDeclaration[0,95]
    id: Identifier[9,17] name="retained"
    params: Identifier[18,26] name="aaaaaaaa"
    body: BlockStatement[28,95]
      body: ReturnStatement[31,93]
        argument: ObjectExpression[38,92]
          properties[0]: Property[40,48] shorthand kind="init"
            key: Identifier[40,48] name="aaaaaaaa"
            value: Identifier[40,48] name="aaaaaaaa"
          properties[1]: Property[50,65] kind="init"
            key: Identifier[50,55] name="value"
            value: Identifier[57,65] name="aaaaaaaa"
          properties[2]: Property[67,90] computed kind="init"
            key: Literal[68,79] value="__proto__" raw="\"__proto__\""
            value: Identifier[82,90] name="aaaaaaaa"
  body[1]: FunctionDeclaration[96,151]
    id: Identifier[105,111] name="pinned"
    params: Identifier[112,120] name="zzzzzzzz"
    body: BlockStatement[122,151]
      body: ReturnStatement[125,149]
        argument: CallExpression[132,148]
          callee: Identifier[132,136] name="eval"
          arguments: Literal[137,147] value="zzzzzzzz" raw="\"zzzzzzzz\""
  body[2]: FunctionDeclaration[152,226]
    id: Identifier[161,167] name="holder"
    params: Identifier[168,172] name="name"
    body: BlockStatement[174,226]
      body: ReturnStatement[177,224]
        argument: FunctionExpression[184,223]
          id: Identifier[193,201] name="keepThis"
          body: BlockStatement[204,223]
            body: ReturnStatement[208,220]
              argument: Identifier[215,219] name="name"
  body[3]: ClassDeclaration[227,293]
    id: Identifier[233,244] name="ClassToKeep"
    body: ClassBody[245,293]
      body: MethodDefinition[248,291] kind="constructor"
        key: Identifier[248,259] name="constructor"
        value: FunctionExpression[259,291]
          params: Identifier[260,264] name="aaaa"
          body: BlockStatement[266,291]
            body: ExpressionStatement[270,288]
              expression: AssignmentExpression[270,287] operator="="
                left: MemberExpression[270,280]
                  object: ThisExpression[270,274]
                  property: Identifier[275,280] name="value"
                right: Identifier[283,287] name="aaaa"
  body[4]: ExpressionStatement[294,391]
    expression: CallExpression[294,390]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments[0]: CallExpression[308,335]
        callee: MemberExpression[308,322]
          object: Identifier[308,312] name="JSON"
          property: Identifier[313,322] name="stringify"
        arguments: CallExpression[323,334]
          callee: Identifier[323,331] name="retained"
          arguments: Literal[332,333] value=3 raw="3"
      arguments[1]: CallExpression[338,347]
        callee: Identifier[338,344] name="pinned"
        arguments: Literal[345,346] value=4 raw="4"
      arguments[2]: CallExpression[350,361]
        callee: CallExpression[350,359]
          callee: Identifier[350,356] name="holder"
          arguments: Literal[357,358] value=5 raw="5"
      arguments[3]: MemberExpression[364,388]
        object: NewExpression[364,382]
          callee: Identifier[368,379] name="ClassToKeep"
          arguments: Literal[380,381] value=6 raw="6"
        property: Identifier[383,388] name="value"
```

## prints {"mode":"beautify"}: code

```
function retained(aaaaaaaa) {
  return { aaaaaaaa: aaaaaaaa, value: aaaaaaaa, ["__proto__"]: aaaaaaaa };
}
function pinned(zzzzzzzz) {
  return eval("zzzzzzzz");
}
function holder(name) {
  return function keepThis() {
    return name;
  };
}
class ClassToKeep {
  constructor(aaaa) {
    this.value = aaaa;
  }
}
console.log(
  JSON.stringify(retained(3)),
  pinned(4),
  holder(5)(),
  new ClassToKeep(6).value
);
```

## prints {"mode":"minify"}: code

```
function retained(aaaaaaaa){return{aaaaaaaa:aaaaaaaa,value:aaaaaaaa,["__proto__"]:aaaaaaaa}}function pinned(zzzzzzzz){return eval("zzzzzzzz")}function holder(name){return function keepThis(){return name}}class ClassToKeep{constructor(aaaa){this.value=aaaa}}console.log(JSON.stringify(retained(3)),pinned(4),holder(5)(),new ClassToKeep(6).value);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function retained(a){return{aaaaaaaa:a,value:a,[`__proto__`]:a}}function pinned(zzzzzzzz){return eval(`zzzzzzzz`)}function holder(a){return function(){return a}}class ClassToKeep{constructor(a){this.value=a}}console.log(JSON.stringify(retained(3)),pinned(4),holder(5)(),new ClassToKeep(6).value);
```

## prints {"mode":"minify","ecma":2020,"compress":false,"mangle":true}: code

```
function retained(a){return{aaaaaaaa:a,value:a,["__proto__"]:a}}function pinned(zzzzzzzz){return eval("zzzzzzzz")}function holder(a){return function e(){return a}}class ClassToKeep{constructor(a){this.value=a}}console.log(JSON.stringify(retained(3)),pinned(4),holder(5)(),new ClassToKeep(6).value);
```

## prints {"mode":"copy"}: code

```
function retained(aaaaaaaa) {
	return { aaaaaaaa, value: aaaaaaaa, ["__proto__"]: aaaaaaaa };
}
function pinned(zzzzzzzz) {
	return eval("zzzzzzzz");
}
function holder(name) {
	return function keepThis() {
		return name;
	};
}
class ClassToKeep {
	constructor(aaaa) {
		this.value = aaaa;
	}
}
console.log(
	JSON.stringify(retained(3)),
	pinned(4),
	holder(5)(),
	new ClassToKeep(6).value
);

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":{"keepFnames":true}}: code

```
function retained(a){return{aaaaaaaa:a,value:a,[`__proto__`]:a}}function pinned(zzzzzzzz){return eval(`zzzzzzzz`)}function holder(a){return function(){return a}}class ClassToKeep{constructor(a){this.value=a}}console.log(JSON.stringify(retained(3)),pinned(4),holder(5)(),new ClassToKeep(6).value);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":{"keepClassnames":true}}: code

```
function retained(a){return{aaaaaaaa:a,value:a,[`__proto__`]:a}}function pinned(zzzzzzzz){return eval(`zzzzzzzz`)}function holder(a){return function(){return a}}class ClassToKeep{constructor(a){this.value=a}}console.log(JSON.stringify(retained(3)),pinned(4),holder(5)(),new ClassToKeep(6).value);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":{"reserved":["aaaa"]}}: code

```
function retained(a){return{aaaaaaaa:a,value:a,[`__proto__`]:a}}function pinned(zzzzzzzz){return eval(`zzzzzzzz`)}function holder(a){return function(){return a}}class ClassToKeep{constructor(aaaa){this.value=aaaa}}console.log(JSON.stringify(retained(3)),pinned(4),holder(5)(),new ClassToKeep(6).value);
```
