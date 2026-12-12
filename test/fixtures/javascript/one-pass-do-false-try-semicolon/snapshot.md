## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] string[39,42|40,41]="g" ,[42,43] typeof[44,50] name[51,52] ==/!=/===/!==[53,56] string[57,65|58,64]="number" ?[66,67] name[68,69] :[70,71] name[72,73] ([73,74] )[74,75] )[75,76] ;[76,77] }[78,79] do[80,82] {[83,84] try[86,89] {[90,91] name[94,95] ++/--[95,97] ;[97,98] }[100,101] finally[102,109] {[110,111] name[114,115] ++/--[115,117] ;[117,118] }[120,121] }[122,123] while[124,129] ([130,131] num[131,132] )[132,133] ;[133,134] name[135,136] ([136,137] )[137,138] ;[138,139] do[140,142] {[143,144] try[146,149] {[150,151] name[154,155] =[156,157] function[158,166] ([167,168] )[168,169] {[170,171] return[175,181] num[182,183] ;[183,184] }[187,188] ;[188,189] }[191,192] catch[193,198] ([199,200] name[200,201] )[201,202] {[203,204] }[204,205] }[206,207] while[208,213] ([214,215] false[215,220] )[220,221] ;[221,222] ([223,224] name[224,225] )[225,226] ([226,227] )[227,228] ;[228,229] for[230,233] ([234,235] var[235,238] name[239,240] =[241,242] num[243,244] ;[244,245] name[246,247] </>/<=/>=[248,249] num[250,251] ;[251,252] name[253,254] ++/--[254,256] )[256,257] {[258,259] do[261,263] {[264,265] try[268,271] {[272,273] name[277,278] =[279,280] name[281,282] ;[282,283] }[286,287] finally[288,295] {[296,297] name[301,302] ([302,303] )[303,304] ;[304,305] }[308,309] }[311,312] while[313,318] ([319,320] num[320,321] )[321,322] ;[322,323] name[325,326] ([326,327] )[327,328] ;[328,329] }[330,331] name[332,339] .[339,340] name[340,343] ([343,344] typeof[344,350] name[351,352] )[352,353] ;[353,354] end=355
```

## parses: tree

```
Program[0,355] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,79]
    id: Identifier[20,21] name="g"
    body: BlockStatement[24,79]
      body: ExpressionStatement[27,77]
        expression: CallExpression[27,76]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments[0]: Literal[39,42] value="g" raw="\"g\""
          arguments[1]: ConditionalExpression[44,75]
            test: BinaryExpression[44,65] operator="==="
              left: UnaryExpression[44,52] prefix operator="typeof"
                argument: Identifier[51,52] name="n"
              right: Literal[57,65] value="number" raw="\"number\""
            consequent: Identifier[68,69] name="n"
            alternate: CallExpression[72,75]
              callee: Identifier[72,73] name="n"
  body[2]: DoWhileStatement[80,134]
    body: BlockStatement[83,123]
      body: TryStatement[86,121]
        block: BlockStatement[90,101]
          body: ExpressionStatement[94,98]
            expression: UpdateExpression[94,97] operator="++"
              argument: Identifier[94,95] name="n"
        finalizer: BlockStatement[110,121]
          body: ExpressionStatement[114,118]
            expression: UpdateExpression[114,117] operator="++"
              argument: Identifier[114,115] name="n"
    test: Literal[131,132] value=0 raw="0"
  body[3]: ExpressionStatement[135,139]
    expression: CallExpression[135,138]
      callee: Identifier[135,136] name="g"
  body[4]: DoWhileStatement[140,222]
    body: BlockStatement[143,207]
      body: TryStatement[146,205]
        block: BlockStatement[150,192]
          body: ExpressionStatement[154,189]
            expression: AssignmentExpression[154,188] operator="="
              left: Identifier[154,155] name="n"
              right: FunctionExpression[158,188]
                body: BlockStatement[170,188]
                  body: ReturnStatement[175,184]
                    argument: Literal[182,183] value=3 raw="3"
        handler: CatchClause[193,205]
          param: Identifier[200,201] name="e"
          body: BlockStatement[203,205]
    test: Literal[215,220] value=false raw="false"
  body[5]: ExpressionStatement[223,229]
    expression: CallExpression[223,228]
      callee: Identifier[224,225] name="g"
  body[6]: ForStatement[230,331]
    init: VariableDeclaration[235,244] kind="var"
      declarations: VariableDeclarator[239,244]
        id: Identifier[239,240] name="i"
        init: Literal[243,244] value=0 raw="0"
    test: BinaryExpression[246,251] operator="<"
      left: Identifier[246,247] name="i"
      right: Literal[250,251] value=2 raw="2"
    update: UpdateExpression[253,256] operator="++"
      argument: Identifier[253,254] name="i"
    body: BlockStatement[258,331]
      body[0]: DoWhileStatement[261,323]
        body: BlockStatement[264,312]
          body: TryStatement[268,309]
            block: BlockStatement[272,287]
              body: ExpressionStatement[277,283]
                expression: AssignmentExpression[277,282] operator="="
                  left: Identifier[277,278] name="n"
                  right: Identifier[281,282] name="i"
            finalizer: BlockStatement[296,309]
              body: ExpressionStatement[301,305]
                expression: CallExpression[301,304]
                  callee: Identifier[301,302] name="g"
        test: Literal[320,321] value=0 raw="0"
      body[1]: ExpressionStatement[325,329]
        expression: CallExpression[325,328]
          callee: Identifier[325,326] name="g"
  body[7]: ExpressionStatement[332,354]
    expression: CallExpression[332,353]
      callee: MemberExpression[332,343]
        object: Identifier[332,339] name="console"
        property: Identifier[340,343] name="log"
      arguments: UnaryExpression[344,352] prefix operator="typeof"
        argument: Identifier[351,352] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function g() {
  console.log("g", typeof n === "number" ? n : n());
}
do {
  try {
    n++;
  } finally {
    n++;
  }
} while (0);
g();
do {
  try {
    n =
      function() {
        return 3;
      };
  } catch (e) {}
} while (false);
g();
for (var i = 0; i < 2; i++) {
  do {
    try {
      n = i;
    } finally {
      g();
    }
  } while (0);
  g();
}
console.log(typeof n);
```

## prints {"mode":"minify"}: code

```
var n=0;function g(){console.log("g",typeof n==="number"?n:n())}do{try{n++}finally{n++}}while(0);g();do{try{n=function(){return 3}}catch(e){}}while(false);g();for(var i=0;i<2;i++){do{try{n=i}finally{g()}}while(0);g()}console.log(typeof n);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var n=0;function g(){console.log("g","number"==typeof n?n:n())}try{n++}finally{n++}g();try{n=function(){return 3}}catch(e){}g();for(var i=0;i<2;i++){try{n=i}finally{g()}g()}console.log(typeof n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function g(){console.log("g","number"==typeof n?n:n())}try{n++}finally{n++}g();try{n=function(){return 3}}catch(e){}g();for(var i=0;i<2;i++){try{n=i}finally{g()}g()}console.log(typeof n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function g() {
	console.log("g", typeof n === "number" ? n : n());
}
do {
	try {
		n++;
	} finally {
		n++;
	}
} while (0);
g();
do {
	try {
		n = function () {
			return 3;
		};
	} catch (e) {}
} while (false);
(g)();
for (var i = 0; i < 2; i++) {
	do {
		try {
			n = i;
		} finally {
			g();
		}
	} while (0);
	g();
}
console.log(typeof n);

```
