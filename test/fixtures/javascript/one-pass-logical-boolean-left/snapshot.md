## tokenizes: tokens

```
comment[0,72|2,72|0,2]// function[73,81] name[82,83] ([83,84] name[84,85] )[85,86] {[87,88] return[90,96] name[97,98] ;[98,99] }[100,101] var[102,105] name[106,112] =[113,114] [[115,116] num[116,117] ,[117,118] num[119,120] ,[120,121] string[122,124|123,123]="" ,[124,125] string[126,129|127,128]="a" ,[129,130] null[131,135] ,[135,136] name[137,146] ,[146,147] {[148,149] }[149,150] ][150,151] ;[151,152] for[153,156] ([157,158] var[158,161] name[162,163] =[164,165] num[166,167] ;[167,168] name[169,170] </>/<=/>=[171,172] name[173,179] .[179,180] name[180,186] ;[186,187] name[188,189] ++/--[189,191] )[191,192] {[193,194] var[196,199] name[200,201] =[202,203] name[204,210] [[210,211] name[211,212] ][212,213] ;[213,214] name[216,223] .[223,224] name[224,227] ([227,228] ([228,229] name[229,230] ([230,231] name[231,232] )[232,233] ||[234,236] false[237,242] )[242,243] &&[244,246] string[247,250|248,249]="R" ,[250,251] ([252,253] name[253,254] ([254,255] name[255,256] )[256,257] &&[258,260] true[261,265] )[265,266] ||[267,269] string[270,273|271,272]="R" )[273,274] ;[274,275] name[277,284] .[284,285] name[285,288] ([288,289] ([289,290] name[290,291] ([291,292] name[292,293] )[293,294] ||[295,297] true[298,302] )[302,303] &&[304,306] string[307,310|308,309]="R" ,[310,311] ([312,313] name[313,314] ([314,315] name[315,316] )[316,317] &&[318,320] false[321,326] )[326,327] ||[328,330] string[331,334|332,333]="R" )[334,335] ;[335,336] var[338,341] name[342,343] =[344,345] {[346,347] name[348,349] :[349,350] name[351,352] }[353,354] ;[354,355] name[357,364] .[364,365] name[365,368] ([368,369] ([369,370] name[370,371] .[371,372] name[372,373] ||[374,376] false[377,382] )[382,383] &&[384,386] num[387,388] ,[388,389] ([390,391] name[391,392] .[392,393] name[393,394] &&[395,397] true[398,402] )[402,403] ||[404,406] num[407,408] )[408,409] ;[409,410] comment[412,465|414,465|412,414]// name[467,474] .[474,475] name[475,478] ([478,479] ([479,480] name[480,481] ([481,482] name[482,483] )[483,484] ||[485,487] num[488,489] )[489,490] &&[491,493] string[494,497|495,496]="Z" ,[497,498] ([499,500] name[500,501] ([501,502] name[502,503] )[503,504] &&[505,507] num[508,509] )[509,510] ||[511,513] string[514,517|515,516]="Y" )[517,518] ;[518,519] }[520,521] end=522
```

## parses: tree

```
Program[0,522] sourceType="module"
  body[0]: FunctionDeclaration[73,101]
    id: Identifier[82,83] name="t"
    params: Identifier[84,85] name="v"
    body: BlockStatement[87,101]
      body: ReturnStatement[90,99]
        argument: Identifier[97,98] name="v"
  body[1]: VariableDeclaration[102,152] kind="var"
    declarations: VariableDeclarator[106,151]
      id: Identifier[106,112] name="values"
      init: ArrayExpression[115,151]
        elements[0]: Literal[116,117] value=0 raw="0"
        elements[1]: Literal[119,120] value=1 raw="1"
        elements[2]: Literal[122,124] raw="\"\""
        elements[3]: Literal[126,129] value="a" raw="\"a\""
        elements[4]: Literal[131,135] raw="null"
        elements[5]: Identifier[137,146] name="undefined"
        elements[6]: ObjectExpression[148,150]
  body[2]: ForStatement[153,521]
    init: VariableDeclaration[158,167] kind="var"
      declarations: VariableDeclarator[162,167]
        id: Identifier[162,163] name="i"
        init: Literal[166,167] value=0 raw="0"
    test: BinaryExpression[169,186] operator="<"
      left: Identifier[169,170] name="i"
      right: MemberExpression[173,186]
        object: Identifier[173,179] name="values"
        property: Identifier[180,186] name="length"
    update: UpdateExpression[188,191] operator="++"
      argument: Identifier[188,189] name="i"
    body: BlockStatement[193,521]
      body[0]: VariableDeclaration[196,214] kind="var"
        declarations: VariableDeclarator[200,213]
          id: Identifier[200,201] name="v"
          init: MemberExpression[204,213] computed
            object: Identifier[204,210] name="values"
            property: Identifier[211,212] name="i"
      body[1]: ExpressionStatement[216,275]
        expression: CallExpression[216,274]
          callee: MemberExpression[216,227]
            object: Identifier[216,223] name="console"
            property: Identifier[224,227] name="log"
          arguments[0]: LogicalExpression[228,250] operator="&&"
            left: LogicalExpression[229,242] operator="||"
              left: CallExpression[229,233]
                callee: Identifier[229,230] name="t"
                arguments: Identifier[231,232] name="v"
              right: Literal[237,242] value=false raw="false"
            right: Literal[247,250] value="R" raw="\"R\""
          arguments[1]: LogicalExpression[252,273] operator="||"
            left: LogicalExpression[253,265] operator="&&"
              left: CallExpression[253,257]
                callee: Identifier[253,254] name="t"
                arguments: Identifier[255,256] name="v"
              right: Literal[261,265] value=true raw="true"
            right: Literal[270,273] value="R" raw="\"R\""
      body[2]: ExpressionStatement[277,336]
        expression: CallExpression[277,335]
          callee: MemberExpression[277,288]
            object: Identifier[277,284] name="console"
            property: Identifier[285,288] name="log"
          arguments[0]: LogicalExpression[289,310] operator="&&"
            left: LogicalExpression[290,302] operator="||"
              left: CallExpression[290,294]
                callee: Identifier[290,291] name="t"
                arguments: Identifier[292,293] name="v"
              right: Literal[298,302] value=true raw="true"
            right: Literal[307,310] value="R" raw="\"R\""
          arguments[1]: LogicalExpression[312,334] operator="||"
            left: LogicalExpression[313,326] operator="&&"
              left: CallExpression[313,317]
                callee: Identifier[313,314] name="t"
                arguments: Identifier[315,316] name="v"
              right: Literal[321,326] value=false raw="false"
            right: Literal[331,334] value="R" raw="\"R\""
      body[3]: VariableDeclaration[338,355] kind="var"
        declarations: VariableDeclarator[342,354]
          id: Identifier[342,343] name="o"
          init: ObjectExpression[346,354]
            properties: Property[348,352] kind="init"
              key: Identifier[348,349] name="p"
              value: Identifier[351,352] name="v"
      body[4]: ExpressionStatement[357,410]
        expression: CallExpression[357,409]
          callee: MemberExpression[357,368]
            object: Identifier[357,364] name="console"
            property: Identifier[365,368] name="log"
          arguments[0]: LogicalExpression[369,388] operator="&&"
            left: LogicalExpression[370,382] operator="||"
              left: MemberExpression[370,373]
                object: Identifier[370,371] name="o"
                property: Identifier[372,373] name="p"
              right: Literal[377,382] value=false raw="false"
            right: Literal[387,388] value=1 raw="1"
          arguments[1]: LogicalExpression[390,408] operator="||"
            left: LogicalExpression[391,402] operator="&&"
              left: MemberExpression[391,394]
                object: Identifier[391,392] name="o"
                property: Identifier[393,394] name="p"
              right: Literal[398,402] value=true raw="true"
            right: Literal[407,408] value=2 raw="2"
      body[5]: ExpressionStatement[467,519]
        expression: CallExpression[467,518]
          callee: MemberExpression[467,478]
            object: Identifier[467,474] name="console"
            property: Identifier[475,478] name="log"
          arguments[0]: LogicalExpression[479,497] operator="&&"
            left: LogicalExpression[480,489] operator="||"
              left: CallExpression[480,484]
                callee: Identifier[480,481] name="t"
                arguments: Identifier[482,483] name="v"
              right: Literal[488,489] value=0 raw="0"
            right: Literal[494,497] value="Z" raw="\"Z\""
          arguments[1]: LogicalExpression[499,517] operator="||"
            left: LogicalExpression[500,509] operator="&&"
              left: CallExpression[500,504]
                callee: Identifier[500,501] name="t"
                arguments: Identifier[502,503] name="v"
              right: Literal[508,509] value=1 raw="1"
            right: Literal[514,517] value="Y" raw="\"Y\""
```

## prints {"mode":"beautify"}: code

```
function t(v) {
  return v;
}
var values = [0, 1, "", "a", null, undefined, {}];
for (var i = 0; i < values.length; i++) {
  var v = values[i];
  console.log((t(v) || false) && "R", t(v) && true || "R");
  console.log((t(v) || true) && "R", t(v) && false || "R");
  var o = { p: v };
  console.log((o.p || false) && 1, o.p && true || 2);
  console.log((t(v) || 0) && "Z", t(v) && 1 || "Y");
}
```

## prints {"mode":"minify"}: code

```
function t(v){return v}var values=[0,1,"","a",null,undefined,{}];for(var i=0;i<values.length;i++){var v=values[i];console.log((t(v)||false)&&"R",t(v)&&true||"R");console.log((t(v)||true)&&"R",t(v)&&false||"R");var o={p:v};console.log((o.p||false)&&1,o.p&&true||2);console.log((t(v)||0)&&"Z",t(v)&&1||"Y")}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function t(v){return v}var values=[0,1,"","a",null,void 0,{}];for(var i=0;i<values.length;i++){var v=values[i];console.log(!!t(v)&&"R",t(v)&&!0||"R"),console.log("R","R");var o={p:v};console.log(!!o.p&&1,o.p&&!0||2),console.log((t(v)||0)&&"Z",t(v)&&1||"Y")}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function t(v){return v}for(var values=[0,1,"","a",null,void 0,{}],i=0;i<values.length;i++){var v=values[i];console.log(!!t(v)&&"R",t(v)&&!0||"R"),console.log((t(v),"R"),(t(v),"R"));var o={p:v};console.log(!!o.p&&1,o.p&&!0||2),console.log((t(v)||0)&&"Z",t(v)&&1||"Y")}
```

## prints {"mode":"copy"}: code

```
// A logical left whose boolean right side decides, or gives, its value.
function t(v) {
	return v;
}
var values = [0, 1, "", "a", null, undefined, {}];
for (var i = 0; i < values.length; i++) {
	var v = values[i];
	console.log((t(v) || false) && "R", (t(v) && true) || "R");
	console.log((t(v) || true) && "R", (t(v) && false) || "R");
	var o = { p: v };
	console.log((o.p || false) && 1, (o.p && true) || 2);
	// A right side other than a boolean keeps its value.
	console.log((t(v) || 0) && "Z", (t(v) && 1) || "Y");
}

```
