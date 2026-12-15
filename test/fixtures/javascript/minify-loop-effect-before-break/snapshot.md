## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] true[8,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,42] .[42,43] name[43,46] ([46,47] typeof[47,53] name[54,59] )[59,60] ;[60,61] }[62,63] name[64,65] :[65,66] for[67,70] ([71,72] ;[72,73] ;[73,74] )[74,75] {[76,77] name[79,80] ([80,81] function[81,89] ([90,91] )[91,92] {[93,94] name[97,98] :[98,99] for[100,103] ([104,105] ;[105,106] ;[106,107] )[107,108] for[109,112] ([113,114] ;[114,115] ;[115,116] )[116,117] if[118,120] ([121,122] name[122,123] )[123,124] break[125,130] name[131,132] ;[132,133] }[135,136] )[136,137] ;[137,138] if[140,142] ([143,144] name[144,145] )[145,146] break[147,152] name[153,154] ;[154,155] }[156,157] name[158,159] :[159,160] for[161,164] ([165,166] ;[166,167] ;[167,168] )[168,169] {[170,171] name[173,174] ([174,175] class[178,183] {[184,185] name[189,195] {[196,197] name[202,203] :[203,204] for[205,208] ([209,210] ;[210,211] ;[211,212] )[212,213] for[214,217] ([218,219] ;[219,220] ;[220,221] )[221,222] if[223,225] ([226,227] name[227,228] )[228,229] break[230,235] name[236,237] ;[237,238] }[242,243] }[246,247] )[249,250] ;[250,251] if[253,255] ([256,257] name[257,258] )[258,259] break[260,265] name[266,267] ;[267,268] }[269,270] end=271
```

## parses: tree

```
Program[0,271] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="x"
      init: Literal[8,12] value=true raw="true"
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,24] name="h"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,63]
      body: ExpressionStatement[35,61]
        expression: CallExpression[35,60]
          callee: MemberExpression[35,46]
            object: Identifier[35,42] name="console"
            property: Identifier[43,46] name="log"
          arguments: UnaryExpression[47,59] prefix operator="typeof"
            argument: Identifier[54,59] name="value"
  body[2]: LabeledStatement[64,157]
    label: Identifier[64,65] name="a"
    body: ForStatement[67,157]
      body: BlockStatement[76,157]
        body[0]: ExpressionStatement[79,138]
          expression: CallExpression[79,137]
            callee: Identifier[79,80] name="h"
            arguments: FunctionExpression[81,136]
              body: BlockStatement[93,136]
                body: LabeledStatement[97,133]
                  label: Identifier[97,98] name="a"
                  body: ForStatement[100,133]
                    body: ForStatement[109,133]
                      body: IfStatement[118,133]
                        test: Identifier[122,123] name="y"
                        consequent: BreakStatement[125,133]
                          label: Identifier[131,132] name="a"
        body[1]: IfStatement[140,155]
          test: Identifier[144,145] name="x"
          consequent: BreakStatement[147,155]
            label: Identifier[153,154] name="a"
  body[3]: LabeledStatement[158,270]
    label: Identifier[158,159] name="a"
    body: ForStatement[161,270]
      body: BlockStatement[170,270]
        body[0]: ExpressionStatement[173,251]
          expression: CallExpression[173,250]
            callee: Identifier[173,174] name="h"
            arguments: ClassExpression[178,247]
              body: ClassBody[184,247]
                body: StaticBlock[189,243]
                  body: LabeledStatement[202,238]
                    label: Identifier[202,203] name="a"
                    body: ForStatement[205,238]
                      body: ForStatement[214,238]
                        body: IfStatement[223,238]
                          test: Identifier[227,228] name="y"
                          consequent: BreakStatement[230,238]
                            label: Identifier[236,237] name="a"
        body[1]: IfStatement[253,268]
          test: Identifier[257,258] name="x"
          consequent: BreakStatement[260,268]
            label: Identifier[266,267] name="a"
```

## prints {"mode":"beautify"}: code

```
var x = true;
function h(value) {
  console.log(typeof value);
}
a: for (;;) {
  h(
    function() {
      a: for (;;) for (;;) if (y) break a;
    }
  );
  if (x) break a;
}
a: for (;;) {
  h(
    class {
      static {
        a: for (;;) for (;;) if (y) break a;
      }
    }
  );
  if (x) break a;
}
```

## prints {"mode":"minify"}: code

```
var x=true;function h(value){console.log(typeof value)}a:for(;;){h(function(){a:for(;;)for(;;)if(y)break a});if(x)break a}a:for(;;){h(class{static{a:for(;;)for(;;)if(y)break a}});if(x)break a}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var x=!0;function h(value){console.log(typeof value)}for(;h(function(){a:for(;;)for(;;)if(y)break a}),!x;);for(;h(class{static{a:for(;;)for(;;)if(y)break a}}),!x;);
```

## prints {"mode":"copy"}: code

```
var x = true;
function h(value) {
	console.log(typeof value);
}
a: for (;;) {
	h(function () {
		a: for (;;) for (;;) if (y) break a;
	});
	if (x) break a;
}
a: for (;;) {
	h(
		class {
			static {
				a: for (;;) for (;;) if (y) break a;
			}
		}
	);
	if (x) break a;
}

```
