## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] ([17,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] string[35,38|36,37]="g" )[38,39] ;[39,40] return[42,48] num[49,50] ;[50,51] }[52,53] ;[53,54] var[55,58] name[59,60] =[61,62] function[63,71] ([72,73] name[73,74] )[74,75] {[76,77] name[79,86] .[86,87] name[87,90] ([90,91] string[91,94|92,93]="f" ,[94,95] name[96,97] )[97,98] ;[98,99] }[100,101] ;[101,102] ([103,104] function[104,112] ([113,114] name[114,115] )[115,116] {[117,118] var[120,123] name[124,125] =[126,127] num[128,129] ,[129,130] name[133,134] ;[134,135] if[137,139] ([140,141] ([141,142] name[142,143] =[144,145] name[146,147] ([147,148] )[148,149] )[149,150] )[150,151] {[152,153] if[156,158] ([159,160] ([160,161] name[161,162] =[163,164] name[165,166] )[166,167] )[167,168] name[169,170] ([170,171] num[171,172] )[172,173] ;[173,174] else[177,181] name[182,183] ([183,184] num[184,185] )[185,186] ;[186,187] }[189,190] else[191,195] name[196,197] ([197,198] num[198,199] )[199,200] ;[200,201] name[203,210] .[210,211] name[211,214] ([214,215] string[215,218|216,217]="m" ,[218,219] name[220,221] )[221,222] ;[222,223] }[224,225] )[225,226] ([226,227] name[227,231] .[231,232] name[232,238] ([238,239] )[239,240] </>/<=/>=[241,242] num[243,244] )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: VariableDeclaration[0,54] kind="var"
    declarations: VariableDeclarator[4,53]
      id: Identifier[4,5] name="g"
      init: FunctionExpression[8,53]
        body: BlockStatement[20,53]
          body[0]: ExpressionStatement[23,40]
            expression: CallExpression[23,39]
              callee: MemberExpression[23,34]
                object: Identifier[23,30] name="console"
                property: Identifier[31,34] name="log"
              arguments: Literal[35,38] value="g" raw="\"g\""
          body[1]: ReturnStatement[42,51]
            argument: Literal[49,50] value=0 raw="0"
  body[1]: VariableDeclaration[55,102] kind="var"
    declarations: VariableDeclarator[59,101]
      id: Identifier[59,60] name="f"
      init: FunctionExpression[63,101]
        params: Identifier[73,74] name="v"
        body: BlockStatement[76,101]
          body: ExpressionStatement[79,99]
            expression: CallExpression[79,98]
              callee: MemberExpression[79,90]
                object: Identifier[79,86] name="console"
                property: Identifier[87,90] name="log"
              arguments[0]: Literal[91,94] value="f" raw="\"f\""
              arguments[1]: Identifier[96,97] name="v"
  body[2]: ExpressionStatement[103,246]
    expression: CallExpression[103,245]
      callee: FunctionExpression[104,225]
        params: Identifier[114,115] name="b"
        body: BlockStatement[117,225]
          body[0]: VariableDeclaration[120,135] kind="var"
            declarations[0]: VariableDeclarator[124,129]
              id: Identifier[124,125] name="m"
              init: Literal[128,129] value=0 raw="0"
            declarations[1]: VariableDeclarator[133,134]
              id: Identifier[133,134] name="n"
          body[1]: IfStatement[137,201]
            test: AssignmentExpression[142,149] operator="="
              left: Identifier[142,143] name="m"
              right: CallExpression[146,149]
                callee: Identifier[146,147] name="g"
            consequent: BlockStatement[152,190]
              body: IfStatement[156,187]
                test: AssignmentExpression[161,166] operator="="
                  left: Identifier[161,162] name="n"
                  right: Identifier[165,166] name="b"
                consequent: ExpressionStatement[169,174]
                  expression: CallExpression[169,173]
                    callee: Identifier[169,170] name="f"
                    arguments: Literal[171,172] value=1 raw="1"
                alternate: ExpressionStatement[182,187]
                  expression: CallExpression[182,186]
                    callee: Identifier[182,183] name="f"
                    arguments: Literal[184,185] value=2 raw="2"
            alternate: ExpressionStatement[196,201]
              expression: CallExpression[196,200]
                callee: Identifier[196,197] name="f"
                arguments: Literal[198,199] value=2 raw="2"
          body[2]: ExpressionStatement[203,223]
            expression: CallExpression[203,222]
              callee: MemberExpression[203,214]
                object: Identifier[203,210] name="console"
                property: Identifier[211,214] name="log"
              arguments[0]: Literal[215,218] value="m" raw="\"m\""
              arguments[1]: Identifier[220,221] name="m"
      arguments: BinaryExpression[227,244] operator="<"
        left: CallExpression[227,240]
          callee: MemberExpression[227,238]
            object: Identifier[227,231] name="Math"
            property: Identifier[232,238] name="random"
        right: Literal[243,244] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var g =
  function() {
    console.log("g");
    return 0;
  };
var f =
  function(v) {
    console.log("f", v);
  };
(
  function(b) {
    var m = 0, n;
    if (m = g()) {
      if (n = b) f(1); else f(2);
    } else f(2);
    console.log("m", m);
  }
)(Math.random() < 2);
```

## prints {"mode":"minify"}: code

```
var g=function(){console.log("g");return 0};var f=function(v){console.log("f",v)};(function(b){var m=0,n;if(m=g()){if(n=b)f(1);else f(2)}else f(2);console.log("m",m)})(Math.random()<2);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var g=function(){return console.log("g"),0},f=function(n){console.log("f",n)};(function(n){var o=0,e;(o=g())&&(e=n)?f(1):f(2),console.log("m",o)})(Math.random()<2);
```

## prints {"mode":"copy"}: code

```
var g = function () {
	console.log("g");
	return 0;
};
var f = function (v) {
	console.log("f", v);
};
(function (b) {
	var m = 0,
		n;
	if ((m = g())) {
		if ((n = b)) f(1);
		else f(2);
	} else f(2);
	console.log("m", m);
})(Math.random() < 2);

```
