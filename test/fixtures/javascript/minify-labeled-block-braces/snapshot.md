## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] name[21,22] :[22,23] {[24,25] {[28,29] name[33,36] name[37,38] =[39,40] num[41,42] ;[42,43] do[47,49] {[50,51] }[51,52] while[53,58] ([59,60] name[60,61] ++/--[61,63] </>/<=/>=[64,65] num[66,67] )[67,68] ;[68,69] }[72,73] }[75,76] try[78,81] {[82,83] return[86,92] name[93,94] ;[94,95] }[97,98] catch[99,104] ([105,106] name[106,111] )[111,112] {[113,114] return[117,123] name[124,129] .[129,130] name[130,134] ;[134,135] }[137,138] }[139,140] var[142,145] name[146,147] =[148,149] num[150,151] ;[151,152] function[153,161] name[162,170] ([170,171] )[171,172] {[173,174] if[176,178] ([179,180] name[180,181] ++/--[181,183] </>/<=/>=[184,186] num[187,188] )[188,189] return[190,196] string[197,204|198,203]="early" ;[204,205] name[207,208] :[208,209] {[210,211] {[214,215] name[219,222] name[223,224] =[225,226] num[227,228] ;[228,229] while[233,238] ([239,240] name[240,241] ++/--[241,243] </>/<=/>=[244,245] num[246,247] )[247,248] {[249,250] }[250,251] }[254,255] }[257,258] return[260,266] name[267,268] ;[268,269] }[270,271] function[273,281] name[282,283] ([283,284] )[284,285] {[286,287] name[289,296] .[296,297] name[297,300] ([300,301] string[301,304|302,303]="g" )[304,305] ;[305,306] return[308,314] num[315,316] ;[316,317] }[318,319] function[320,328] name[329,337] ([337,338] )[338,339] {[340,341] name[343,345] :[345,346] {[347,348] if[351,353] ([354,355] string[355,358|356,357]="q" )[358,359] {[360,361] const[365,370] name[371,373] =[374,375] name[376,377] ([377,378] )[378,379] ;[379,380] name[384,391] .[391,392] name[392,395] ([395,396] name[396,398] )[398,399] ;[399,400] }[403,404] }[406,407] name[409,410] ([410,411] )[411,412] ;[412,413] }[414,415] function[416,424] name[425,437] ([437,438] )[438,439] {[440,441] name[443,445] :[445,446] {[447,448] if[451,453] ([454,455] string[455,458|456,457]="q" )[458,459] {[460,461] const[465,470] name[471,473] =[474,475] name[476,477] ([477,478] )[478,479] ;[479,480] name[484,491] .[491,492] name[492,495] ([495,496] name[496,498] )[498,499] ;[499,500] }[503,504] }[506,507] `[509,510] template[510,510] ${[510,512] name[512,513] ([513,514] )[514,515] }[515,516] template[516,516] `[516,517] ;[517,518] }[519,520] name[522,529] .[529,530] name[530,533] ([533,534] name[534,540] ([540,541] )[541,542] )[542,543] ;[543,544] try[545,548] {[549,550] name[552,559] .[559,560] name[560,563] ([563,564] name[564,572] ([572,573] )[573,574] )[574,575] ;[575,576] }[577,578] catch[579,584] ([585,586] name[586,591] )[591,592] {[593,594] name[596,603] .[603,604] name[604,607] ([607,608] name[608,613] .[613,614] name[614,618] )[618,619] ;[619,620] }[621,622] name[623,631] ([631,632] )[632,633] ;[633,634] try[635,638] {[639,640] name[642,654] ([654,655] )[655,656] ;[656,657] }[658,659] catch[660,665] ([666,667] name[667,672] )[672,673] {[674,675] name[677,684] .[684,685] name[685,688] ([688,689] name[689,694] .[694,695] name[695,699] )[699,700] ;[700,701] }[702,703] end=704
```

## parses: tree

```
Program[0,704] sourceType="module"
  body[0]: FunctionDeclaration[0,140]
    id: Identifier[9,15] name="leaked"
    body: BlockStatement[18,140]
      body[0]: LabeledStatement[21,76]
        label: Identifier[21,22] name="L"
        body: BlockStatement[24,76]
          body: BlockStatement[28,73]
            body[0]: VariableDeclaration[33,43] kind="let"
              declarations: VariableDeclarator[37,42]
                id: Identifier[37,38] name="o"
                init: Literal[41,42] value=1 raw="1"
            body[1]: DoWhileStatement[47,69]
              body: BlockStatement[50,52]
              test: BinaryExpression[60,67] operator=">"
                left: UpdateExpression[60,63] operator="--"
                  argument: Identifier[60,61] name="o"
                right: Literal[66,67] value=0 raw="0"
      body[1]: TryStatement[78,138]
        block: BlockStatement[82,98]
          body: ReturnStatement[86,95]
            argument: Identifier[93,94] name="o"
        handler: CatchClause[99,138]
          param: Identifier[106,111] name="error"
          body: BlockStatement[113,138]
            body: ReturnStatement[117,135]
              argument: MemberExpression[124,134]
                object: Identifier[124,129] name="error"
                property: Identifier[130,134] name="name"
  body[1]: VariableDeclaration[142,152] kind="var"
    declarations: VariableDeclarator[146,151]
      id: Identifier[146,147] name="t"
      init: Literal[150,151] value=5 raw="5"
  body[2]: FunctionDeclaration[153,271]
    id: Identifier[162,170] name="shadowed"
    body: BlockStatement[173,271]
      body[0]: IfStatement[176,205]
        test: BinaryExpression[180,188] operator="<="
          left: UpdateExpression[180,183] operator="--"
            argument: Identifier[180,181] name="t"
          right: Literal[187,188] value=0 raw="0"
        consequent: ReturnStatement[190,205]
          argument: Literal[197,204] value="early" raw="\"early\""
      body[1]: LabeledStatement[207,258]
        label: Identifier[207,208] name="L"
        body: BlockStatement[210,258]
          body: BlockStatement[214,255]
            body[0]: VariableDeclaration[219,229] kind="let"
              declarations: VariableDeclarator[223,228]
                id: Identifier[223,224] name="t"
                init: Literal[227,228] value=3 raw="3"
            body[1]: WhileStatement[233,251]
              test: BinaryExpression[240,247] operator=">"
                left: UpdateExpression[240,243] operator="--"
                  argument: Identifier[240,241] name="t"
                right: Literal[246,247] value=0 raw="0"
              body: BlockStatement[249,251]
      body[2]: ReturnStatement[260,269]
        argument: Identifier[267,268] name="t"
  body[3]: FunctionDeclaration[273,319]
    id: Identifier[282,283] name="g"
    body: BlockStatement[286,319]
      body[0]: ExpressionStatement[289,306]
        expression: CallExpression[289,305]
          callee: MemberExpression[289,300]
            object: Identifier[289,296] name="console"
            property: Identifier[297,300] name="log"
          arguments: Literal[301,304] value="g" raw="\"g\""
      body[1]: ReturnStatement[308,317]
        argument: Literal[315,316] value=1 raw="1"
  body[4]: FunctionDeclaration[320,415]
    id: Identifier[329,337] name="thenCall"
    body: BlockStatement[340,415]
      body[0]: LabeledStatement[343,407]
        label: Identifier[343,345] name="L6"
        body: BlockStatement[347,407]
          body: IfStatement[351,404]
            test: Literal[355,358] value="q" raw="\"q\""
            consequent: BlockStatement[360,404]
              body[0]: VariableDeclaration[365,380] kind="const"
                declarations: VariableDeclarator[371,379]
                  id: Identifier[371,373] name="c7"
                  init: CallExpression[376,379]
                    callee: Identifier[376,377] name="g"
              body[1]: ExpressionStatement[384,400]
                expression: CallExpression[384,399]
                  callee: MemberExpression[384,395]
                    object: Identifier[384,391] name="console"
                    property: Identifier[392,395] name="log"
                  arguments: Identifier[396,398] name="c7"
      body[1]: ExpressionStatement[409,413]
        expression: CallExpression[409,412]
          callee: Identifier[409,410] name="g"
  body[5]: FunctionDeclaration[416,520]
    id: Identifier[425,437] name="thenTemplate"
    body: BlockStatement[440,520]
      body[0]: LabeledStatement[443,507]
        label: Identifier[443,445] name="L6"
        body: BlockStatement[447,507]
          body: IfStatement[451,504]
            test: Literal[455,458] value="q" raw="\"q\""
            consequent: BlockStatement[460,504]
              body[0]: VariableDeclaration[465,480] kind="const"
                declarations: VariableDeclarator[471,479]
                  id: Identifier[471,473] name="c7"
                  init: CallExpression[476,479]
                    callee: Identifier[476,477] name="g"
              body[1]: ExpressionStatement[484,500]
                expression: CallExpression[484,499]
                  callee: MemberExpression[484,495]
                    object: Identifier[484,491] name="console"
                    property: Identifier[492,495] name="log"
                  arguments: Identifier[496,498] name="c7"
      body[1]: ExpressionStatement[509,518]
        expression: TemplateLiteral[509,517]
          quasis[0]: TemplateElement[510,510] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[516,516] value={"raw":"","cooked":""} tail
          expressions: CallExpression[512,515]
            callee: Identifier[512,513] name="g"
  body[6]: ExpressionStatement[522,544]
    expression: CallExpression[522,543]
      callee: MemberExpression[522,533]
        object: Identifier[522,529] name="console"
        property: Identifier[530,533] name="log"
      arguments: CallExpression[534,542]
        callee: Identifier[534,540] name="leaked"
  body[7]: TryStatement[545,622]
    block: BlockStatement[549,578]
      body: ExpressionStatement[552,576]
        expression: CallExpression[552,575]
          callee: MemberExpression[552,563]
            object: Identifier[552,559] name="console"
            property: Identifier[560,563] name="log"
          arguments: CallExpression[564,574]
            callee: Identifier[564,572] name="shadowed"
    handler: CatchClause[579,622]
      param: Identifier[586,591] name="error"
      body: BlockStatement[593,622]
        body: ExpressionStatement[596,620]
          expression: CallExpression[596,619]
            callee: MemberExpression[596,607]
              object: Identifier[596,603] name="console"
              property: Identifier[604,607] name="log"
            arguments: MemberExpression[608,618]
              object: Identifier[608,613] name="error"
              property: Identifier[614,618] name="name"
  body[8]: ExpressionStatement[623,634]
    expression: CallExpression[623,633]
      callee: Identifier[623,631] name="thenCall"
  body[9]: TryStatement[635,703]
    block: BlockStatement[639,659]
      body: ExpressionStatement[642,657]
        expression: CallExpression[642,656]
          callee: Identifier[642,654] name="thenTemplate"
    handler: CatchClause[660,703]
      param: Identifier[667,672] name="error"
      body: BlockStatement[674,703]
        body: ExpressionStatement[677,701]
          expression: CallExpression[677,700]
            callee: MemberExpression[677,688]
              object: Identifier[677,684] name="console"
              property: Identifier[685,688] name="log"
            arguments: MemberExpression[689,699]
              object: Identifier[689,694] name="error"
              property: Identifier[695,699] name="name"
```

## prints {"mode":"beautify"}: code

```
function leaked() {
  L: {
    {
      let o = 1;
      do {} while (o-- > 0);
    }
  }
  try {
    return o;
  } catch (error) {
    return error.name;
  }
}
var t = 5;
function shadowed() {
  if (t-- <= 0) return "early";
  L: {
    {
      let t = 3;
      while (t-- > 0) {}
    }
  }
  return t;
}
function g() {
  console.log("g");
  return 1;
}
function thenCall() {
  L6: {
    if ("q") {
      const c7 = g();
      console.log(c7);
    }
  }
  g();
}
function thenTemplate() {
  L6: {
    if ("q") {
      const c7 = g();
      console.log(c7);
    }
  }
  `${g()}`;
}
console.log(leaked());
try {
  console.log(shadowed());
} catch (error) {
  console.log(error.name);
}
thenCall();
try {
  thenTemplate();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function leaked(){L:{{let o=1;do{}while(o-- >0)}}try{return o}catch(error){return error.name}}var t=5;function shadowed(){if(t--<=0)return"early";L:{{let t=3;while(t-- >0){}}}return t}function g(){console.log("g");return 1}function thenCall(){L6:{if("q"){const c7=g();console.log(c7)}}g()}function thenTemplate(){L6:{if("q"){const c7=g();console.log(c7)}}`${g()}`}console.log(leaked());try{console.log(shadowed())}catch(error){console.log(error.name)}thenCall();try{thenTemplate()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function leaked(){{let o=1;do{}while(o-- >0)}try{return o}catch(error){return error.name}}var t=5;function shadowed(){if(t--<=0)return"early";{let t=3;for(;t-- >0;);}return t}function g(){return console.log("g"),1}function thenCall(){{let c7=g();console.log(c7)}g()}function thenTemplate(){{let c7=g();console.log(c7)}`${g()}`}console.log(leaked());try{console.log(shadowed())}catch(error){console.log(error.name)}thenCall();try{thenTemplate()}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function leaked() {
	L: {
		{
			let o = 1;
			do {} while (o-- > 0);
		}
	}
	try {
		return o;
	} catch (error) {
		return error.name;
	}
}

var t = 5;
function shadowed() {
	if (t-- <= 0) return "early";
	L: {
		{
			let t = 3;
			while (t-- > 0) {}
		}
	}
	return t;
}

function g() {
	console.log("g");
	return 1;
}
function thenCall() {
	L6: {
		if ("q") {
			const c7 = g();
			console.log(c7);
		}
	}
	g();
}
function thenTemplate() {
	L6: {
		if ("q") {
			const c7 = g();
			console.log(c7);
		}
	}
	`${g()}`;
}

console.log(leaked());
try {
	console.log(shadowed());
} catch (error) {
	console.log(error.name);
}
thenCall();
try {
	thenTemplate();
} catch (error) {
	console.log(error.name);
}

```
