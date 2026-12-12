## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] name[30,34] )[34,35] {[36,37] name[39,42] .[42,43] name[43,47] ([47,48] name[48,52] )[52,53] ;[53,54] }[55,56] function[57,65] name[66,73] ([73,74] name[74,79] ,[79,80] name[81,86] )[86,87] {[88,89] if[91,93] ([94,95] !/~[95,96] name[96,101] ||[102,104] !/~[105,106] name[106,111] )[111,112] return[113,119] ;[119,120] name[122,126] ([126,127] string[127,134|128,133]="first" )[134,135] ;[135,136] name[138,142] ([142,143] string[143,151|144,150]="second" )[151,152] ;[152,153] }[154,155] function[156,164] name[165,172] ([172,173] name[173,178] ,[178,179] name[180,185] ,[185,186] name[187,192] )[192,193] {[194,195] if[197,199] ([200,201] !/~[201,202] name[202,207] ||[208,210] !/~[211,212] name[212,217] )[217,218] return[219,225] ;[225,226] if[228,230] ([231,232] !/~[232,233] name[233,238] )[238,239] return[240,246] ;[246,247] name[249,253] ([253,254] string[254,263|255,262]="chained" )[263,264] ;[264,265] }[266,267] function[268,276] name[277,283] ([283,284] name[284,289] ,[289,290] name[291,296] ,[296,297] name[298,303] )[303,304] {[305,306] if[308,310] ([311,312] !/~[312,313] ([313,314] name[314,319] &&[320,322] name[323,328] )[328,329] ||[330,332] !/~[333,334] name[334,339] )[339,340] return[341,347] ;[347,348] name[350,354] ([354,355] string[355,363|356,362]="nested" )[363,364] ;[364,365] }[366,367] for[368,371] ([372,373] const[373,378] name[379,384] name[385,387] [[388,389] true[389,393] ,[393,394] false[395,400] ][400,401] )[401,402] {[403,404] for[406,409] ([410,411] const[411,416] name[417,422] name[423,425] [[426,427] num[427,428] ,[428,429] num[430,431] ][431,432] )[432,433] {[434,435] name[438,445] ([445,446] name[446,451] ,[451,452] name[453,458] )[458,459] ;[459,460] name[463,470] ([470,471] name[471,476] ,[476,477] name[478,483] ,[483,484] name[485,490] )[490,491] ;[491,492] name[495,501] ([501,502] name[502,507] ,[507,508] name[509,514] ,[514,515] !/~[516,517] name[517,522] )[522,523] ;[523,524] }[526,527] }[528,529] name[530,537] .[537,538] name[538,541] ([541,542] name[542,545] .[545,546] name[546,550] ([550,551] string[551,554|552,553]="," )[554,555] )[555,556] ;[556,557] end=558
```

## parses: tree

```
Program[0,558] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,56]
    id: Identifier[25,29] name="step"
    params: Identifier[30,34] name="name"
    body: BlockStatement[36,56]
      body: ExpressionStatement[39,54]
        expression: CallExpression[39,53]
          callee: MemberExpression[39,47]
            object: Identifier[39,42] name="log"
            property: Identifier[43,47] name="push"
          arguments: Identifier[48,52] name="name"
  body[2]: FunctionDeclaration[57,155]
    id: Identifier[66,73] name="guarded"
    params[0]: Identifier[74,79] name="ready"
    params[1]: Identifier[81,86] name="value"
    body: BlockStatement[88,155]
      body[0]: IfStatement[91,120]
        test: LogicalExpression[95,111] operator="||"
          left: UnaryExpression[95,101] prefix operator="!"
            argument: Identifier[96,101] name="ready"
          right: UnaryExpression[105,111] prefix operator="!"
            argument: Identifier[106,111] name="value"
        consequent: ReturnStatement[113,120]
      body[1]: ExpressionStatement[122,136]
        expression: CallExpression[122,135]
          callee: Identifier[122,126] name="step"
          arguments: Literal[127,134] value="first" raw="\"first\""
      body[2]: ExpressionStatement[138,153]
        expression: CallExpression[138,152]
          callee: Identifier[138,142] name="step"
          arguments: Literal[143,151] value="second" raw="\"second\""
  body[3]: FunctionDeclaration[156,267]
    id: Identifier[165,172] name="chained"
    params[0]: Identifier[173,178] name="ready"
    params[1]: Identifier[180,185] name="value"
    params[2]: Identifier[187,192] name="extra"
    body: BlockStatement[194,267]
      body[0]: IfStatement[197,226]
        test: LogicalExpression[201,217] operator="||"
          left: UnaryExpression[201,207] prefix operator="!"
            argument: Identifier[202,207] name="ready"
          right: UnaryExpression[211,217] prefix operator="!"
            argument: Identifier[212,217] name="value"
        consequent: ReturnStatement[219,226]
      body[1]: IfStatement[228,247]
        test: UnaryExpression[232,238] prefix operator="!"
          argument: Identifier[233,238] name="extra"
        consequent: ReturnStatement[240,247]
      body[2]: ExpressionStatement[249,265]
        expression: CallExpression[249,264]
          callee: Identifier[249,253] name="step"
          arguments: Literal[254,263] value="chained" raw="\"chained\""
  body[4]: FunctionDeclaration[268,367]
    id: Identifier[277,283] name="nested"
    params[0]: Identifier[284,289] name="ready"
    params[1]: Identifier[291,296] name="value"
    params[2]: Identifier[298,303] name="other"
    body: BlockStatement[305,367]
      body[0]: IfStatement[308,348]
        test: LogicalExpression[312,339] operator="||"
          left: UnaryExpression[312,329] prefix operator="!"
            argument: LogicalExpression[314,328] operator="&&"
              left: Identifier[314,319] name="ready"
              right: Identifier[323,328] name="other"
          right: UnaryExpression[333,339] prefix operator="!"
            argument: Identifier[334,339] name="value"
        consequent: ReturnStatement[341,348]
      body[1]: ExpressionStatement[350,365]
        expression: CallExpression[350,364]
          callee: Identifier[350,354] name="step"
          arguments: Literal[355,363] value="nested" raw="\"nested\""
  body[5]: ForOfStatement[368,529]
    left: VariableDeclaration[373,384] kind="const"
      declarations: VariableDeclarator[379,384]
        id: Identifier[379,384] name="ready"
    right: ArrayExpression[388,401]
      elements[0]: Literal[389,393] value=true raw="true"
      elements[1]: Literal[395,400] value=false raw="false"
    body: BlockStatement[403,529]
      body: ForOfStatement[406,527]
        left: VariableDeclaration[411,422] kind="const"
          declarations: VariableDeclarator[417,422]
            id: Identifier[417,422] name="value"
        right: ArrayExpression[426,432]
          elements[0]: Literal[427,428] value=0 raw="0"
          elements[1]: Literal[430,431] value=1 raw="1"
        body: BlockStatement[434,527]
          body[0]: ExpressionStatement[438,460]
            expression: CallExpression[438,459]
              callee: Identifier[438,445] name="guarded"
              arguments[0]: Identifier[446,451] name="ready"
              arguments[1]: Identifier[453,458] name="value"
          body[1]: ExpressionStatement[463,492]
            expression: CallExpression[463,491]
              callee: Identifier[463,470] name="chained"
              arguments[0]: Identifier[471,476] name="ready"
              arguments[1]: Identifier[478,483] name="value"
              arguments[2]: Identifier[485,490] name="value"
          body[2]: ExpressionStatement[495,524]
            expression: CallExpression[495,523]
              callee: Identifier[495,501] name="nested"
              arguments[0]: Identifier[502,507] name="ready"
              arguments[1]: Identifier[509,514] name="value"
              arguments[2]: UnaryExpression[516,522] prefix operator="!"
                argument: Identifier[517,522] name="ready"
  body[6]: ExpressionStatement[530,557]
    expression: CallExpression[530,556]
      callee: MemberExpression[530,541]
        object: Identifier[530,537] name="console"
        property: Identifier[538,541] name="log"
      arguments: CallExpression[542,555]
        callee: MemberExpression[542,550]
          object: Identifier[542,545] name="log"
          property: Identifier[546,550] name="join"
        arguments: Literal[551,554] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const log = [];
function step(name) {
  log.push(name);
}
function guarded(ready, value) {
  if (!ready || !value) return;
  step("first");
  step("second");
}
function chained(ready, value, extra) {
  if (!ready || !value) return;
  if (!extra) return;
  step("chained");
}
function nested(ready, value, other) {
  if (!(ready && other) || !value) return;
  step("nested");
}
for (const ready of [true, false]) {
  for (const value of [0, 1]) {
    guarded(ready, value);
    chained(ready, value, value);
    nested(ready, value, !ready);
  }
}
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
const log=[];function step(name){log.push(name)}function guarded(ready,value){if(!ready||!value)return;step("first");step("second")}function chained(ready,value,extra){if(!ready||!value)return;if(!extra)return;step("chained")}function nested(ready,value,other){if(!(ready&&other)||!value)return;step("nested")}for(const ready of[true,false]){for(const value of[0,1]){guarded(ready,value);chained(ready,value,value);nested(ready,value,!ready)}}console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];function step(name){log.push(name)}function guarded(ready,value){if(ready&&value)step("first"),step("second")}function chained(ready,value,extra){if(!ready||!value||!extra)return;step("chained")}function nested(ready,value,other){!ready||!other||!value||step("nested")}for(let ready of[!0,!1])for(let value of[0,1])guarded(ready,value),chained(ready,value,value),nested(ready,value,!ready);console.log(log.join(","));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
const log=[];function step(name){log.push(name)}function guarded(ready,value){if(ready&&value)step(`first`),step(`second`)}function chained(ready,value,extra){if(!ready||!value||!extra)return;step(`chained`)}function nested(ready,value,other){!ready||!other||!value||step(`nested`)}for(let ready of[!0,!1])for(let value of[0,1])guarded(ready,value),chained(ready,value,value),nested(ready,value,!ready);console.log(log.join(`,`));
```

## prints {"mode":"copy"}: code

```
const log = [];
function step(name) {
	log.push(name);
}
function guarded(ready, value) {
	if (!ready || !value) return;
	step("first");
	step("second");
}
function chained(ready, value, extra) {
	if (!ready || !value) return;
	if (!extra) return;
	step("chained");
}
function nested(ready, value, other) {
	if (!(ready && other) || !value) return;
	step("nested");
}
for (const ready of [true, false]) {
	for (const value of [0, 1]) {
		guarded(ready, value);
		chained(ready, value, value);
		nested(ready, value, !ready);
	}
}
console.log(log.join(","));

```
