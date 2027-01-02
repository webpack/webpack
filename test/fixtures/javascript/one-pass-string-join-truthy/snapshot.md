## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,45] )[45,46] ;[46,47] return[49,55] name[56,57] ;[57,58] }[59,60] function[61,69] name[70,74] ([74,75] name[75,83] )[83,84] {[85,86] name[88,95] .[95,96] name[96,99] ([99,100] string[100,103|101,102]="0" +/-[104,105] name[106,114] ?[115,116] string[117,122|118,121]="yes" :[123,124] string[125,129|126,128]="no" )[129,130] ;[130,131] name[133,140] .[140,141] name[141,144] ([144,145] name[145,153] +/-[154,155] string[156,159|157,158]="0" ?[160,161] string[162,167|163,166]="Yes" :[168,169] string[170,174|171,173]="No" )[174,175] ;[175,176] if[178,180] ([181,182] name[182,187] ([187,188] string[188,191|189,190]="x" )[191,192] +/-[193,194] string[195,198|196,197]="!" )[198,199] name[200,203] .[203,204] name[204,208] ([208,209] string[209,215|210,214]="then" )[215,216] ;[216,217] else[219,223] name[224,227] .[227,228] name[228,232] ([232,233] string[233,239|234,238]="else" )[239,240] ;[240,241] }[242,243] name[244,248] ([248,249] {[249,250] name[252,260] :[260,261] function[262,270] ([271,272] )[272,273] {[274,275] name[278,281] .[281,282] name[282,286] ([286,287] string[287,297|288,296]="toString" )[297,298] ;[298,299] return[302,308] string[309,311|310,310]="" ;[311,312] }[314,315] }[316,317] )[317,318] ;[318,319] try[320,323] {[324,325] name[327,334] .[334,335] name[335,338] ([338,339] string[342,345|343,344]="0" +/-[346,347] ([351,352] function[352,360] ([361,362] )[362,363] {[364,365] throw[370,375] string[376,382|377,381]="nope" ;[382,383] }[387,388] )[388,389] ([389,390] )[390,391] ?[395,396] string[397,402|398,401]="yes" :[406,407] string[408,412|409,411]="no" )[414,415] ;[415,416] }[417,418] catch[419,424] ([425,426] name[426,427] )[427,428] {[429,430] name[432,439] .[439,440] name[440,443] ([443,444] name[444,445] )[445,446] ;[446,447] }[448,449] name[450,457] .[457,458] name[458,461] ([461,462] name[462,465] .[465,466] name[466,470] ([470,471] )[471,472] )[472,473] ;[473,474] end=475
```

## parses: tree

```
Program[0,475] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,60]
    id: Identifier[23,28] name="value"
    params: Identifier[29,30] name="v"
    body: BlockStatement[32,60]
      body[0]: ExpressionStatement[35,47]
        expression: CallExpression[35,46]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Identifier[44,45] name="v"
      body[1]: ReturnStatement[49,58]
        argument: Identifier[56,57] name="v"
  body[2]: FunctionDeclaration[61,243]
    id: Identifier[70,74] name="pick"
    params: Identifier[75,83] name="anything"
    body: BlockStatement[85,243]
      body[0]: ExpressionStatement[88,131]
        expression: CallExpression[88,130]
          callee: MemberExpression[88,99]
            object: Identifier[88,95] name="console"
            property: Identifier[96,99] name="log"
          arguments: ConditionalExpression[100,129]
            test: BinaryExpression[100,114] operator="+"
              left: Literal[100,103] value="0" raw="\"0\""
              right: Identifier[106,114] name="anything"
            consequent: Literal[117,122] value="yes" raw="\"yes\""
            alternate: Literal[125,129] value="no" raw="\"no\""
      body[1]: ExpressionStatement[133,176]
        expression: CallExpression[133,175]
          callee: MemberExpression[133,144]
            object: Identifier[133,140] name="console"
            property: Identifier[141,144] name="log"
          arguments: ConditionalExpression[145,174]
            test: BinaryExpression[145,159] operator="+"
              left: Identifier[145,153] name="anything"
              right: Literal[156,159] value="0" raw="\"0\""
            consequent: Literal[162,167] value="Yes" raw="\"Yes\""
            alternate: Literal[170,174] value="No" raw="\"No\""
      body[2]: IfStatement[178,241]
        test: BinaryExpression[182,198] operator="+"
          left: CallExpression[182,192]
            callee: Identifier[182,187] name="value"
            arguments: Literal[188,191] value="x" raw="\"x\""
          right: Literal[195,198] value="!" raw="\"!\""
        consequent: ExpressionStatement[200,217]
          expression: CallExpression[200,216]
            callee: MemberExpression[200,208]
              object: Identifier[200,203] name="log"
              property: Identifier[204,208] name="push"
            arguments: Literal[209,215] value="then" raw="\"then\""
        alternate: ExpressionStatement[224,241]
          expression: CallExpression[224,240]
            callee: MemberExpression[224,232]
              object: Identifier[224,227] name="log"
              property: Identifier[228,232] name="push"
            arguments: Literal[233,239] value="else" raw="\"else\""
  body[3]: ExpressionStatement[244,319]
    expression: CallExpression[244,318]
      callee: Identifier[244,248] name="pick"
      arguments: ObjectExpression[249,317]
        properties: Property[252,315] kind="init"
          key: Identifier[252,260] name="toString"
          value: FunctionExpression[262,315]
            body: BlockStatement[274,315]
              body[0]: ExpressionStatement[278,299]
                expression: CallExpression[278,298]
                  callee: MemberExpression[278,286]
                    object: Identifier[278,281] name="log"
                    property: Identifier[282,286] name="push"
                  arguments: Literal[287,297] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[302,312]
                argument: Literal[309,311] raw="\"\""
  body[4]: TryStatement[320,449]
    block: BlockStatement[324,418]
      body: ExpressionStatement[327,416]
        expression: CallExpression[327,415]
          callee: MemberExpression[327,338]
            object: Identifier[327,334] name="console"
            property: Identifier[335,338] name="log"
          arguments: ConditionalExpression[342,412]
            test: BinaryExpression[342,391] operator="+"
              left: Literal[342,345] value="0" raw="\"0\""
              right: CallExpression[351,391]
                callee: FunctionExpression[352,388]
                  body: BlockStatement[364,388]
                    body: ThrowStatement[370,383]
                      argument: Literal[376,382] value="nope" raw="\"nope\""
            consequent: Literal[397,402] value="yes" raw="\"yes\""
            alternate: Literal[408,412] value="no" raw="\"no\""
    handler: CatchClause[419,449]
      param: Identifier[426,427] name="e"
      body: BlockStatement[429,449]
        body: ExpressionStatement[432,447]
          expression: CallExpression[432,446]
            callee: MemberExpression[432,443]
              object: Identifier[432,439] name="console"
              property: Identifier[440,443] name="log"
            arguments: Identifier[444,445] name="e"
  body[5]: ExpressionStatement[450,474]
    expression: CallExpression[450,473]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments: CallExpression[462,472]
        callee: MemberExpression[462,470]
          object: Identifier[462,465] name="log"
          property: Identifier[466,470] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function value(v) {
  log.push(v);
  return v;
}
function pick(anything) {
  console.log("0" + anything ? "yes" : "no");
  console.log(anything + "0" ? "Yes" : "No");
  if (value("x") + "!") log.push("then"); else log.push("else");
}
pick({
  toString: function () {
    log.push("toString");
    return "";
  },
});
try {
  console.log(
    "0" +
      function () {
        throw "nope";
      }() ? "yes" : "no"
  );
} catch (e) {
  console.log(e);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function value(v){log.push(v);return v}function pick(anything){console.log("0"+anything?"yes":"no");console.log(anything+"0"?"Yes":"No");if(value("x")+"!")log.push("then");else log.push("else")}pick({toString:function(){log.push("toString");return""}});try{console.log("0"+function(){throw"nope"}()?"yes":"no")}catch(e){console.log(e)}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
var log=[],anything={toString:function(){return log.push("toString"),""}};console.log((""+anything,"yes"));console.log((anything+"0","Yes"));log.push("x");log.push("then");try{console.log((""+function(){throw"nope"}(),"yes"))}catch(e){console.log(e)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function value(v){return log.push(v),v}function pick(anything){console.log((""+anything,"yes")),console.log((anything+"0","Yes")),value("x")+"",log.push("then")}pick({toString:function(){return log.push("toString"),""}});try{console.log((""+function(){throw"nope"}(),"yes"))}catch(e){console.log(e)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function value(v) {
	log.push(v);
	return v;
}
function pick(anything) {
	console.log("0" + anything ? "yes" : "no");
	console.log(anything + "0" ? "Yes" : "No");
	if (value("x") + "!") log.push("then");
	else log.push("else");
}
pick({
	toString: function () {
		log.push("toString");
		return "";
	}
});
try {
	console.log(
		"0" +
			(function () {
				throw "nope";
			})()
			? "yes"
			: "no"
	);
} catch (e) {
	console.log(e);
}
console.log(log.join());

```
