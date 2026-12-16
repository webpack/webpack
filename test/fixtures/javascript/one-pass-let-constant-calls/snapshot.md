## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] ([11,12] )[12,13] =>[14,16] {[17,18] }[18,19] ;[19,20] const[21,26] name[27,32] =[33,34] ([35,36] )[36,37] =>[38,40] string[41,48|42,47]="label" ;[48,49] const[50,55] name[56,62] =[63,64] function[65,73] ([74,75] name[75,76] )[76,77] {[78,79] }[79,80] ;[80,81] name[82,89] .[89,90] name[90,93] ([93,94] name[94,98] ([98,99] )[99,100] ,[100,101] name[102,106] ([106,107] )[107,108] ,[108,109] name[110,115] ([115,116] )[116,117] ,[117,118] name[119,124] ([124,125] )[125,126] ,[126,127] name[128,133] ([133,134] )[134,135] ,[135,136] name[137,143] ([143,144] num[144,145] )[145,146] ,[146,147] name[148,154] ([154,155] num[155,156] )[156,157] )[157,158] ;[158,159] name[160,163] name[164,169] =[170,171] ([172,173] )[173,174] =>[175,177] {[178,179] }[179,180] ;[180,181] name[182,187] =[188,189] ([190,191] )[191,192] =>[193,195] string[196,205|197,204]="written" ;[205,206] name[207,214] .[214,215] name[215,218] ([218,219] name[219,224] ([224,225] )[225,226] ,[226,227] name[228,233] ([233,234] )[234,235] )[235,236] ;[236,237] function[238,246] name[247,252] ([252,253] )[253,254] {[255,256] return[258,264] name[265,269] ([269,270] )[270,271] ;[271,272] }[273,274] try[275,278] {[279,280] name[282,289] .[289,290] name[290,293] ([293,294] name[294,299] ([299,300] )[300,301] )[301,302] ;[302,303] }[304,305] catch[306,311] ([312,313] name[313,314] )[314,315] {[316,317] name[319,326] .[326,327] name[327,330] ([330,331] name[331,332] .[332,333] name[333,337] )[337,338] ;[338,339] }[340,341] const[342,347] name[348,352] =[353,354] ([355,356] )[356,357] =>[358,360] string[361,367|362,366]="kept" ;[367,368] name[369,376] .[376,377] name[377,380] ([380,381] name[381,385] ([385,386] )[386,387] ,[387,388] name[389,393] ([393,394] )[394,395] )[395,396] ;[396,397] const[398,403] name[404,408] =[409,410] ([411,412] )[412,413] =>[414,416] {[417,418] }[418,419] ;[419,420] name[421,428] .[428,429] name[429,432] ([432,433] name[433,437] ([437,438] )[438,439] ,[439,440] name[441,445] ([445,446] )[446,447] ,[447,448] typeof[449,455] name[456,460] )[460,461] ;[461,462] {[463,464] const[466,471] name[472,477] =[478,479] ([480,481] )[481,482] =>[483,485] {[486,487] }[487,488] ;[488,489] name[491,498] .[498,499] name[499,502] ([502,503] name[503,508] ([508,509] )[509,510] ,[510,511] name[512,517] ([517,518] )[518,519] )[519,520] ;[520,521] }[522,523] end=524
```

## parses: tree

```
Program[0,524] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="let"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,8] name="none"
      init: ArrowFunctionExpression[11,19]
        body: BlockStatement[17,19]
  body[1]: VariableDeclaration[21,49] kind="const"
    declarations: VariableDeclarator[27,48]
      id: Identifier[27,32] name="label"
      init: ArrowFunctionExpression[35,48] expression
        body: Literal[41,48] value="label" raw="\"label\""
  body[2]: VariableDeclaration[50,81] kind="const"
    declarations: VariableDeclarator[56,80]
      id: Identifier[56,62] name="ignore"
      init: FunctionExpression[65,80]
        params: Identifier[75,76] name="a"
        body: BlockStatement[78,80]
  body[3]: ExpressionStatement[82,159]
    expression: CallExpression[82,158]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments[0]: CallExpression[94,100]
        callee: Identifier[94,98] name="none"
      arguments[1]: CallExpression[102,108]
        callee: Identifier[102,106] name="none"
      arguments[2]: CallExpression[110,117]
        callee: Identifier[110,115] name="label"
      arguments[3]: CallExpression[119,126]
        callee: Identifier[119,124] name="label"
      arguments[4]: CallExpression[128,135]
        callee: Identifier[128,133] name="label"
      arguments[5]: CallExpression[137,146]
        callee: Identifier[137,143] name="ignore"
        arguments: Literal[144,145] value=1 raw="1"
      arguments[6]: CallExpression[148,157]
        callee: Identifier[148,154] name="ignore"
        arguments: Literal[155,156] value=2 raw="2"
  body[4]: VariableDeclaration[160,181] kind="let"
    declarations: VariableDeclarator[164,180]
      id: Identifier[164,169] name="later"
      init: ArrowFunctionExpression[172,180]
        body: BlockStatement[178,180]
  body[5]: ExpressionStatement[182,206]
    expression: AssignmentExpression[182,205] operator="="
      left: Identifier[182,187] name="later"
      right: ArrowFunctionExpression[190,205] expression
        body: Literal[196,205] value="written" raw="\"written\""
  body[6]: ExpressionStatement[207,237]
    expression: CallExpression[207,236]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments[0]: CallExpression[219,226]
        callee: Identifier[219,224] name="later"
      arguments[1]: CallExpression[228,235]
        callee: Identifier[228,233] name="later"
  body[7]: FunctionDeclaration[238,274]
    id: Identifier[247,252] name="early"
    body: BlockStatement[255,274]
      body: ReturnStatement[258,272]
        argument: CallExpression[265,271]
          callee: Identifier[265,269] name="kept"
  body[8]: TryStatement[275,341]
    block: BlockStatement[279,305]
      body: ExpressionStatement[282,303]
        expression: CallExpression[282,302]
          callee: MemberExpression[282,293]
            object: Identifier[282,289] name="console"
            property: Identifier[290,293] name="log"
          arguments: CallExpression[294,301]
            callee: Identifier[294,299] name="early"
    handler: CatchClause[306,341]
      param: Identifier[313,314] name="e"
      body: BlockStatement[316,341]
        body: ExpressionStatement[319,339]
          expression: CallExpression[319,338]
            callee: MemberExpression[319,330]
              object: Identifier[319,326] name="console"
              property: Identifier[327,330] name="log"
            arguments: MemberExpression[331,337]
              object: Identifier[331,332] name="e"
              property: Identifier[333,337] name="name"
  body[9]: VariableDeclaration[342,368] kind="const"
    declarations: VariableDeclarator[348,367]
      id: Identifier[348,352] name="kept"
      init: ArrowFunctionExpression[355,367] expression
        body: Literal[361,367] value="kept" raw="\"kept\""
  body[10]: ExpressionStatement[369,397]
    expression: CallExpression[369,396]
      callee: MemberExpression[369,380]
        object: Identifier[369,376] name="console"
        property: Identifier[377,380] name="log"
      arguments[0]: CallExpression[381,387]
        callee: Identifier[381,385] name="kept"
      arguments[1]: CallExpression[389,395]
        callee: Identifier[389,393] name="kept"
  body[11]: VariableDeclaration[398,420] kind="const"
    declarations: VariableDeclarator[404,419]
      id: Identifier[404,408] name="read"
      init: ArrowFunctionExpression[411,419]
        body: BlockStatement[417,419]
  body[12]: ExpressionStatement[421,462]
    expression: CallExpression[421,461]
      callee: MemberExpression[421,432]
        object: Identifier[421,428] name="console"
        property: Identifier[429,432] name="log"
      arguments[0]: CallExpression[433,439]
        callee: Identifier[433,437] name="read"
      arguments[1]: CallExpression[441,447]
        callee: Identifier[441,445] name="read"
      arguments[2]: UnaryExpression[449,460] prefix operator="typeof"
        argument: Identifier[456,460] name="read"
  body[13]: BlockStatement[463,523]
    body[0]: VariableDeclaration[466,489] kind="const"
      declarations: VariableDeclarator[472,488]
        id: Identifier[472,477] name="inner"
        init: ArrowFunctionExpression[480,488]
          body: BlockStatement[486,488]
    body[1]: ExpressionStatement[491,521]
      expression: CallExpression[491,520]
        callee: MemberExpression[491,502]
          object: Identifier[491,498] name="console"
          property: Identifier[499,502] name="log"
        arguments[0]: CallExpression[503,510]
          callee: Identifier[503,508] name="inner"
        arguments[1]: CallExpression[512,519]
          callee: Identifier[512,517] name="inner"
```

## prints {"mode":"beautify"}: code

```
let none = () => {};
const label = () => "label";
const ignore = function (a) {};
console.log(none(), none(), label(), label(), label(), ignore(1), ignore(2));
let later = () => {};
later = () => "written";
console.log(later(), later());
function early() {
  return kept();
}
try {
  console.log(early());
} catch (e) {
  console.log(e.name);
}
const kept = () => "kept";
console.log(kept(), kept());
const read = () => {};
console.log(read(), read(), typeof read);
{
  const inner = () => {};
  console.log(inner(), inner());
}
```

## prints {"mode":"minify"}: code

```
let none=()=>{};const label=()=>"label";const ignore=function(a){};console.log(none(),none(),label(),label(),label(),ignore(1),ignore(2));let later=()=>{};later=()=>"written";console.log(later(),later());function early(){return kept()}try{console.log(early())}catch(e){console.log(e.name)}const kept=()=>"kept";console.log(kept(),kept());const read=()=>{};console.log(read(),read(),typeof read);{const inner=()=>{};console.log(inner(),inner())}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0,void 0,"label","label","label",void 0,void 0),console.log("written","written");try{console.log(kept())}catch(e){console.log(e.name)}let kept=()=>"kept";console.log("kept","kept");let read=()=>{};console.log(read(),read(),"function"),console.log(void 0,void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let none=()=>{};const label=()=>"label",ignore=function(a){};console.log(none(),none(),label(),label(),label(),ignore(),ignore());let later=()=>{};later=()=>"written",console.log(later(),later());function early(){return kept()}try{console.log(early())}catch(e){console.log(e.name)}const kept=()=>"kept";console.log(kept(),kept());const read=()=>{};console.log(read(),read(),"function"),console.log(void 0,void 0);
```

## prints {"mode":"copy"}: code

```
let none = () => {};
const label = () => "label";
const ignore = function (a) {};
console.log(none(), none(), label(), label(), label(), ignore(1), ignore(2));
let later = () => {};
later = () => "written";
console.log(later(), later());
function early() {
	return kept();
}
try {
	console.log(early());
} catch (e) {
	console.log(e.name);
}
const kept = () => "kept";
console.log(kept(), kept());
const read = () => {};
console.log(read(), read(), typeof read);
{
	const inner = () => {};
	console.log(inner(), inner());
}

```
