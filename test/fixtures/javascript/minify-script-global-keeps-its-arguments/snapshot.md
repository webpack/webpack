## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,99|77,99|75,77]// function[100,108] name[109,113] ([113,114] name[114,118] ,[118,119] name[120,125] )[125,126] {[127,128] return[130,136] name[137,141] ?[142,143] num[144,145] :[146,147] num[148,149] ;[149,150] }[151,152] name[153,159] .[159,160] name[160,174] ([174,175] name[175,182] ,[182,183] string[184,191|185,190]="print" ,[191,192] {[193,194] name[196,199] ([199,200] )[200,201] {[202,203] name[206,216] .[216,217] name[217,221] =[222,223] function[224,232] ([233,234] )[234,235] {[236,237] return[241,247] name[248,257] .[257,258] name[258,264] ;[264,265] }[268,269] ;[269,270] return[273,279] name[280,287] .[287,288] name[288,291] ;[291,292] }[294,295] }[296,297] )[297,298] ;[298,299] name[300,307] .[307,308] name[308,311] ([311,312] name[312,316] ([316,317] num[317,318] ,[318,319] num[320,321] )[321,322] )[322,323] ;[323,324] name[325,332] .[332,333] name[333,338] ([338,339] name[339,349] .[349,350] name[350,354] ([354,355] num[355,356] ,[356,357] num[358,359] )[359,360] ,[360,361] name[362,366] ([366,367] num[367,368] ,[368,369] num[370,371] )[371,372] )[372,373] ;[373,374] end=375
```

## parses: tree

```
Program[0,375] sourceType="module"
  body[0]: FunctionDeclaration[100,152]
    id: Identifier[109,113] name="plus"
    params[0]: Identifier[114,118] name="flag"
    params[1]: Identifier[120,125] name="other"
    body: BlockStatement[127,152]
      body: ReturnStatement[130,150]
        argument: ConditionalExpression[137,149]
          test: Identifier[137,141] name="flag"
          consequent: Literal[144,145] value=1 raw="1"
          alternate: Literal[148,149] value=2 raw="2"
  body[1]: ExpressionStatement[153,299]
    expression: CallExpression[153,298]
      callee: MemberExpression[153,174]
        object: Identifier[153,159] name="Object"
        property: Identifier[160,174] name="defineProperty"
      arguments[0]: Identifier[175,182] name="console"
      arguments[1]: Literal[184,191] value="print" raw="\"print\""
      arguments[2]: ObjectExpression[193,297]
        properties: Property[196,295] method kind="init"
          key: Identifier[196,199] name="get"
          value: FunctionExpression[199,295]
            body: BlockStatement[202,295]
              body[0]: ExpressionStatement[206,270]
                expression: AssignmentExpression[206,269] operator="="
                  left: MemberExpression[206,221]
                    object: Identifier[206,216] name="globalThis"
                    property: Identifier[217,221] name="plus"
                  right: FunctionExpression[224,269]
                    body: BlockStatement[236,269]
                      body: ReturnStatement[241,265]
                        argument: MemberExpression[248,264]
                          object: Identifier[248,257] name="arguments"
                          property: Identifier[258,264] name="length"
              body[1]: ReturnStatement[273,292]
                argument: MemberExpression[280,291]
                  object: Identifier[280,287] name="console"
                  property: Identifier[288,291] name="log"
  body[2]: ExpressionStatement[300,324]
    expression: CallExpression[300,323]
      callee: MemberExpression[300,311]
        object: Identifier[300,307] name="console"
        property: Identifier[308,311] name="log"
      arguments: CallExpression[312,322]
        callee: Identifier[312,316] name="plus"
        arguments[0]: Literal[317,318] value=1 raw="1"
        arguments[1]: Literal[320,321] value=2 raw="2"
  body[3]: ExpressionStatement[325,374]
    expression: CallExpression[325,373]
      callee: MemberExpression[325,338]
        object: Identifier[325,332] name="console"
        property: Identifier[333,338] name="print"
      arguments[0]: CallExpression[339,360]
        callee: MemberExpression[339,354]
          object: Identifier[339,349] name="globalThis"
          property: Identifier[350,354] name="plus"
        arguments[0]: Literal[355,356] value=1 raw="1"
        arguments[1]: Literal[358,359] value=2 raw="2"
      arguments[1]: CallExpression[362,372]
        callee: Identifier[362,366] name="plus"
        arguments[0]: Literal[367,368] value=1 raw="1"
        arguments[1]: Literal[370,371] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function plus(flag, other) {
  return flag ? 1 : 2;
}
Object.defineProperty(
  console,
  "print",
  {
    get() {
      globalThis.plus = function () {
        return arguments.length;
      };
      return console.log;
    },
  }
);
console.log(plus(1, 2));
console.print(globalThis.plus(1, 2), plus(1, 2));
```

## prints {"mode":"minify"}: code

```
function plus(flag,other){return flag?1:2}Object.defineProperty(console,"print",{get(){globalThis.plus=function(){return arguments.length};return console.log}});console.log(plus(1,2));console.print(globalThis.plus(1,2),plus(1,2));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
function plus(flag,other){return!flag+1}Object.defineProperty(console,"print",{get:()=>(globalThis.plus=function(){return arguments.length},console.log)}),console.log(plus(1,2)),console.print(globalThis.plus(1,2),plus(1,2));
```

## prints {"mode":"copy"}: code

```
// Another script, or a getter here, may set a global function to one that
// reads every argument.
function plus(flag, other) {
	return flag ? 1 : 2;
}
Object.defineProperty(console, "print", {
	get() {
		globalThis.plus = function () {
			return arguments.length;
		};
		return console.log;
	}
});
console.log(plus(1, 2));
console.print(globalThis.plus(1, 2), plus(1, 2));

```
