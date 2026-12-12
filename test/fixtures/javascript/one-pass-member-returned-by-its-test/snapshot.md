## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,22] )[22,23] {[24,25] if[27,29] ([30,31] name[31,38] .[38,39] name[39,44] )[44,45] return[46,52] name[53,60] .[60,61] name[61,66] ;[66,67] return[69,75] string[76,82|77,81]="none" ;[82,83] }[84,85] function[86,94] name[95,102] ([102,103] name[103,110] ,[110,111] name[112,117] )[117,118] {[119,120] if[122,124] ([125,126] name[126,133] .[133,134] name[134,141] )[141,142] return[143,149] name[150,155] ;[155,156] return[158,164] name[165,172] .[172,173] name[173,180] ;[180,181] }[182,183] var[184,187] name[188,195] =[196,197] {[198,199] name[201,206] :[206,207] num[208,209] ,[209,210] name[212,215] name[216,220] ([220,221] )[221,222] {[223,224] return[227,233] ++/--[234,236] this[236,240] .[240,241] name[241,246] ;[246,247] }[249,250] }[251,252] ;[252,253] function[254,262] name[263,269] ([269,270] )[270,271] {[272,273] if[275,277] ([278,279] name[279,286] .[286,287] name[287,291] )[291,292] return[293,299] name[300,307] .[307,308] name[308,312] ;[312,313] return[315,321] num[322,323] ;[323,324] }[325,326] name[327,334] .[334,335] name[335,338] ([338,339] name[341,346] ([346,347] {[347,348] name[349,354] :[354,355] string[356,359|357,358]="x" }[360,361] )[361,362] ,[362,363] name[365,370] ([370,371] {[371,372] }[372,373] )[373,374] ,[374,375] name[377,384] ([384,385] {[385,386] name[387,394] :[394,395] num[396,397] }[398,399] ,[399,400] string[401,405|402,404]="on" )[405,406] ,[406,407] name[409,416] ([416,417] {[417,418] name[419,426] :[426,427] string[428,430|429,429]="" }[431,432] ,[432,433] string[434,438|435,437]="on" )[438,439] ,[439,440] name[442,448] ([448,449] )[449,450] )[451,452] ;[452,453] end=454
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: FunctionDeclaration[0,85]
    id: Identifier[9,14] name="label"
    params: Identifier[15,22] name="options"
    body: BlockStatement[24,85]
      body[0]: IfStatement[27,67]
        test: MemberExpression[31,44]
          object: Identifier[31,38] name="options"
          property: Identifier[39,44] name="label"
        consequent: ReturnStatement[46,67]
          argument: MemberExpression[53,66]
            object: Identifier[53,60] name="options"
            property: Identifier[61,66] name="label"
      body[1]: ReturnStatement[69,83]
        argument: Literal[76,82] value="none" raw="\"none\""
  body[1]: FunctionDeclaration[86,183]
    id: Identifier[95,102] name="enabled"
    params[0]: Identifier[103,110] name="options"
    params[1]: Identifier[112,117] name="value"
    body: BlockStatement[119,183]
      body[0]: IfStatement[122,156]
        test: MemberExpression[126,141]
          object: Identifier[126,133] name="options"
          property: Identifier[134,141] name="enabled"
        consequent: ReturnStatement[143,156]
          argument: Identifier[150,155] name="value"
      body[1]: ReturnStatement[158,181]
        argument: MemberExpression[165,180]
          object: Identifier[165,172] name="options"
          property: Identifier[173,180] name="enabled"
  body[2]: VariableDeclaration[184,253] kind="var"
    declarations: VariableDeclarator[188,252]
      id: Identifier[188,195] name="counter"
      init: ObjectExpression[198,252]
        properties[0]: Property[201,209] kind="init"
          key: Identifier[201,206] name="count"
          value: Literal[208,209] value=0 raw="0"
        properties[1]: Property[212,250] kind="get"
          key: Identifier[216,220] name="next"
          value: FunctionExpression[220,250]
            body: BlockStatement[223,250]
              body: ReturnStatement[227,247]
                argument: UpdateExpression[234,246] prefix operator="++"
                  argument: MemberExpression[236,246]
                    object: ThisExpression[236,240]
                    property: Identifier[241,246] name="count"
  body[3]: FunctionDeclaration[254,326]
    id: Identifier[263,269] name="getter"
    body: BlockStatement[272,326]
      body[0]: IfStatement[275,313]
        test: MemberExpression[279,291]
          object: Identifier[279,286] name="counter"
          property: Identifier[287,291] name="next"
        consequent: ReturnStatement[293,313]
          argument: MemberExpression[300,312]
            object: Identifier[300,307] name="counter"
            property: Identifier[308,312] name="next"
      body[1]: ReturnStatement[315,324]
        argument: Literal[322,323] value=0 raw="0"
  body[4]: ExpressionStatement[327,453]
    expression: CallExpression[327,452]
      callee: MemberExpression[327,338]
        object: Identifier[327,334] name="console"
        property: Identifier[335,338] name="log"
      arguments[0]: CallExpression[341,362]
        callee: Identifier[341,346] name="label"
        arguments: ObjectExpression[347,361]
          properties: Property[349,359] kind="init"
            key: Identifier[349,354] name="label"
            value: Literal[356,359] value="x" raw="\"x\""
      arguments[1]: CallExpression[365,374]
        callee: Identifier[365,370] name="label"
        arguments: ObjectExpression[371,373]
      arguments[2]: CallExpression[377,406]
        callee: Identifier[377,384] name="enabled"
        arguments[0]: ObjectExpression[385,399]
          properties: Property[387,397] kind="init"
            key: Identifier[387,394] name="enabled"
            value: Literal[396,397] value=1 raw="1"
        arguments[1]: Literal[401,405] value="on" raw="\"on\""
      arguments[3]: CallExpression[409,439]
        callee: Identifier[409,416] name="enabled"
        arguments[0]: ObjectExpression[417,432]
          properties: Property[419,430] kind="init"
            key: Identifier[419,426] name="enabled"
            value: Literal[428,430] raw="\"\""
        arguments[1]: Literal[434,438] value="on" raw="\"on\""
      arguments[4]: CallExpression[442,450]
        callee: Identifier[442,448] name="getter"
```

## prints {"mode":"beautify"}: code

```
function label(options) {
  if (options.label) return options.label;
  return "none";
}
function enabled(options, value) {
  if (options.enabled) return value;
  return options.enabled;
}
var counter =
  {
    count: 0,
    get next() {
      return ++this.count;
    }
  };
function getter() {
  if (counter.next) return counter.next;
  return 0;
}
console.log(
  label({ label: "x" }),
  label({}),
  enabled({ enabled: 1 }, "on"),
  enabled({ enabled: "" }, "on"),
  getter()
);
```

## prints {"mode":"minify"}: code

```
function label(options){if(options.label)return options.label;return"none"}function enabled(options,value){if(options.enabled)return value;return options.enabled}var counter={count:0,get next(){return++this.count}};function getter(){if(counter.next)return counter.next;return 0}console.log(label({label:"x"}),label({}),enabled({enabled:1},"on"),enabled({enabled:""},"on"),getter());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function label(options){return options.label||"none"}function enabled(options,value){return options.enabled&&value}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next?counter.next:0}console.log(label({label:"x"}),label({}),enabled({enabled:1},"on"),enabled({enabled:""},"on"),getter());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function label(e){return e.label||"none"}function enabled(e,n){return e.enabled&&n}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next?counter.next:0}console.log(label({label:"x"}),label({}),enabled({enabled:1},"on"),enabled({enabled:""},"on"),getter());
```

## prints {"mode":"copy"}: code

```
function label(options) {
	if (options.label) return options.label;
	return "none";
}
function enabled(options, value) {
	if (options.enabled) return value;
	return options.enabled;
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter() {
	if (counter.next) return counter.next;
	return 0;
}
console.log(
	label({ label: "x" }),
	label({}),
	enabled({ enabled: 1 }, "on"),
	enabled({ enabled: "" }, "on"),
	getter()
);

```
