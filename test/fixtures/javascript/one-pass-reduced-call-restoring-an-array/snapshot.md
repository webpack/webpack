## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] return[18,24] ([25,26] function[26,34] ([35,36] name[36,37] )[37,38] {[39,40] name[43,46] name[47,48] =[49,50] [[51,52] num[52,53] ,[53,54] num[55,56] ][56,57] ;[57,58] return[61,67] ([68,69] function[69,77] ([78,79] name[79,80] ,[80,81] name[82,83] )[83,84] {[85,86] return[90,96] [[97,98] name[98,99] [[99,100] num[100,101] ][101,102] ,[102,103] name[104,105] [[105,106] num[106,107] ][107,108] ,[108,109] name[110,111] ][111,112] ;[112,113] }[116,117] )[117,118] ([118,119] name[119,120] ,[120,121] name[122,123] )[123,124] ;[124,125] }[127,128] )[128,129] ([129,130] [[130,131] num[131,132] ][132,133] )[133,134] ;[134,135] }[136,137] name[138,145] .[145,146] name[146,149] ([149,150] name[150,156] ([156,157] name[157,160] ([160,161] )[161,162] )[162,163] )[163,164] ;[164,165] function[166,174] name[175,181] ([181,182] name[182,183] )[183,184] {[185,186] const[188,193] name[194,195] =[196,197] [[198,199] num[199,200] ,[200,201] num[202,203] ][203,204] ;[204,205] return[207,213] ([214,215] function[215,223] ([224,225] name[225,226] ,[226,227] name[228,229] )[229,230] {[231,232] return[235,241] [[242,243] name[243,244] [[244,245] num[245,246] ][246,247] ,[247,248] name[249,250] [[250,251] num[251,252] ][252,253] ,[253,254] name[255,256] ][256,257] ;[257,258] }[260,261] )[261,262] ([262,263] name[263,264] ,[264,265] name[266,267] )[267,268] ;[268,269] }[270,271] name[272,279] .[279,280] name[280,283] ([283,284] name[284,290] ([290,291] name[291,297] ([297,298] num[298,299] )[299,300] )[300,301] )[301,302] ;[302,303] end=304
```

## parses: tree

```
Program[0,304] sourceType="module"
  body[0]: FunctionDeclaration[0,137]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,137]
      body: ReturnStatement[18,135]
        argument: CallExpression[25,134]
          callee: FunctionExpression[26,128]
            params: Identifier[36,37] name="x"
            body: BlockStatement[39,128]
              body[0]: VariableDeclaration[43,58] kind="let"
                declarations: VariableDeclarator[47,57]
                  id: Identifier[47,48] name="a"
                  init: ArrayExpression[51,57]
                    elements[0]: Literal[52,53] value=1 raw="1"
                    elements[1]: Literal[55,56] value=2 raw="2"
              body[1]: ReturnStatement[61,125]
                argument: CallExpression[68,124]
                  callee: FunctionExpression[69,117]
                    params[0]: Identifier[79,80] name="p"
                    params[1]: Identifier[82,83] name="q"
                    body: BlockStatement[85,117]
                      body: ReturnStatement[90,113]
                        argument: ArrayExpression[97,112]
                          elements[0]: MemberExpression[98,102] computed
                            object: Identifier[98,99] name="p"
                            property: Literal[100,101] value=0 raw="0"
                          elements[1]: MemberExpression[104,108] computed
                            object: Identifier[104,105] name="p"
                            property: Literal[106,107] value=1 raw="1"
                          elements[2]: Identifier[110,111] name="q"
                  arguments[0]: Identifier[119,120] name="a"
                  arguments[1]: Identifier[122,123] name="x"
          arguments: ArrayExpression[130,133]
            elements: Literal[131,132] value=3 raw="3"
  body[1]: ExpressionStatement[138,165]
    expression: CallExpression[138,164]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments: CallExpression[150,163]
        callee: Identifier[150,156] name="String"
        arguments: CallExpression[157,162]
          callee: Identifier[157,160] name="run"
  body[2]: FunctionDeclaration[166,271]
    id: Identifier[175,181] name="stable"
    params: Identifier[182,183] name="x"
    body: BlockStatement[185,271]
      body[0]: VariableDeclaration[188,205] kind="const"
        declarations: VariableDeclarator[194,204]
          id: Identifier[194,195] name="a"
          init: ArrayExpression[198,204]
            elements[0]: Literal[199,200] value=1 raw="1"
            elements[1]: Literal[202,203] value=2 raw="2"
      body[1]: ReturnStatement[207,269]
        argument: CallExpression[214,268]
          callee: FunctionExpression[215,261]
            params[0]: Identifier[225,226] name="p"
            params[1]: Identifier[228,229] name="q"
            body: BlockStatement[231,261]
              body: ReturnStatement[235,258]
                argument: ArrayExpression[242,257]
                  elements[0]: MemberExpression[243,247] computed
                    object: Identifier[243,244] name="p"
                    property: Literal[245,246] value=0 raw="0"
                  elements[1]: MemberExpression[249,253] computed
                    object: Identifier[249,250] name="p"
                    property: Literal[251,252] value=1 raw="1"
                  elements[2]: Identifier[255,256] name="q"
          arguments[0]: Identifier[263,264] name="a"
          arguments[1]: Identifier[266,267] name="x"
  body[3]: ExpressionStatement[272,303]
    expression: CallExpression[272,302]
      callee: MemberExpression[272,283]
        object: Identifier[272,279] name="console"
        property: Identifier[280,283] name="log"
      arguments: CallExpression[284,301]
        callee: Identifier[284,290] name="String"
        arguments: CallExpression[291,300]
          callee: Identifier[291,297] name="stable"
          arguments: Literal[298,299] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function run() {
  return function (x) {
    let a = [1, 2];
    return function (p, q) {
      return [p[0], p[1], q];
    }(a, x);
  }([3]);
}
console.log(String(run()));
function stable(x) {
  const a = [1, 2];
  return function (p, q) {
    return [p[0], p[1], q];
  }(a, x);
}
console.log(String(stable(3)));
```

## prints {"mode":"minify"}: code

```
function run(){return function(x){let a=[1,2];return function(p,q){return[p[0],p[1],q]}(a,x)}([3])}console.log(String(run()));function stable(x){const a=[1,2];return function(p,q){return[p[0],p[1],q]}(a,x)}console.log(String(stable(3)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(){return function(){let a=[1,2];return function(p,q){return[p[0],p[1],q]}(a,[3])}()}console.log(String(run()));function stable(x){return[1,2,x]}console.log(String(stable(3)));
```

## prints {"mode":"copy"}: code

```
function run() {
	return (function (x) {
		let a = [1, 2];
		return (function (p, q) {
			return [p[0], p[1], q];
		})(a, x);
	})([3]);
}
console.log(String(run()));
function stable(x) {
	const a = [1, 2];
	return (function (p, q) {
		return [p[0], p[1], q];
	})(a, x);
}
console.log(String(stable(3)));

```
