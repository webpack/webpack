## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,19|13,18]="value" ;[19,20] name[21,28] .[28,29] name[29,32] ([32,33] name[33,36] )[36,37] ;[37,38] const[39,44] name[45,48] =[49,50] string[51,61|52,60]="some-url" ;[61,62] name[63,70] .[70,71] name[71,74] ([74,75] name[75,78] )[78,79] ;[79,80] const[81,86] name[87,88] =[89,90] string[91,94|92,93]="x" ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] name[108,109] )[109,110] ;[110,111] const[112,117] name[118,124] =[125,126] string[127,135|128,134]="packed" ;[135,136] name[137,144] .[144,145] name[145,148] ([148,149] name[149,155] ,[155,156] num[157,158] )[158,159] ;[159,160] try[162,165] {[166,167] name[169,176] .[176,177] name[177,180] ([180,181] name[181,186] )[186,187] ;[187,188] }[189,190] catch[191,196] ([197,198] name[198,203] )[203,204] {[205,206] name[208,215] .[215,216] name[216,219] ([219,220] name[220,225] .[225,226] name[226,230] )[230,231] ;[231,232] }[233,234] const[235,240] name[241,246] =[247,248] string[249,256|250,255]="later" ;[256,257] name[258,265] .[265,266] name[266,269] ([269,270] name[270,275] )[275,276] ;[276,277] function[279,287] name[288,296] ([296,297] )[297,298] {[299,300] return[302,308] name[309,316] ;[316,317] }[318,319] try[320,323] {[324,325] name[327,334] .[334,335] name[335,338] ([338,339] name[339,347] ([347,348] )[348,349] )[349,350] ;[350,351] }[352,353] catch[354,359] ([360,361] name[361,366] )[366,367] {[368,369] name[371,378] .[378,379] name[379,382] ([382,383] name[383,388] .[388,389] name[389,393] )[393,394] ;[394,395] }[396,397] const[398,403] name[404,411] =[412,413] string[414,423|415,422]="forward" ;[423,424] name[425,432] .[432,433] name[433,436] ([436,437] name[437,445] ([445,446] )[446,447] )[447,448] ;[448,449] try[451,454] {[455,456] name[458,465] .[465,466] name[466,469] ([469,470] name[470,477] ([477,478] )[478,479] )[479,480] ;[480,481] }[482,483] catch[484,489] ([490,491] name[491,496] )[496,497] {[498,499] name[501,508] .[508,509] name[509,512] ([512,513] name[513,518] .[518,519] name[519,523] )[523,524] ;[524,525] }[526,527] const[528,533] name[534,540] =[541,542] string[543,551|544,550]="future" ;[551,552] function[553,561] name[562,569] ([569,570] )[570,571] {[572,573] return[575,581] name[582,588] ;[588,589] }[590,591] name[592,599] .[599,600] name[600,603] ([603,604] name[604,611] ([611,612] )[612,613] )[613,614] ;[614,615] name[617,620] name[621,628] =[629,630] string[631,639|632,638]="before" ;[639,640] function[641,649] name[650,656] ([656,657] )[657,658] {[659,660] name[662,669] =[670,671] string[672,679|673,678]="after" ;[679,680] }[681,682] name[683,689] ([689,690] )[690,691] ;[691,692] name[693,700] .[700,701] name[701,704] ([704,705] name[705,712] )[712,713] ;[713,714] end=715
```

## parses: tree

```
Program[0,715] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,9] name="foo"
      init: Literal[12,19] value="value" raw="\"value\""
  body[1]: ExpressionStatement[21,38]
    expression: CallExpression[21,37]
      callee: MemberExpression[21,32]
        object: Identifier[21,28] name="console"
        property: Identifier[29,32] name="log"
      arguments: Identifier[33,36] name="foo"
  body[2]: VariableDeclaration[39,62] kind="const"
    declarations: VariableDeclarator[45,61]
      id: Identifier[45,48] name="bar"
      init: Literal[51,61] value="some-url" raw="\"some-url\""
  body[3]: ExpressionStatement[63,80]
    expression: CallExpression[63,79]
      callee: MemberExpression[63,74]
        object: Identifier[63,70] name="console"
        property: Identifier[71,74] name="log"
      arguments: Identifier[75,78] name="bar"
  body[4]: VariableDeclaration[81,95] kind="const"
    declarations: VariableDeclarator[87,94]
      id: Identifier[87,88] name="a"
      init: Literal[91,94] value="x" raw="\"x\""
  body[5]: ExpressionStatement[96,111]
    expression: CallExpression[96,110]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: Identifier[108,109] name="a"
  body[6]: VariableDeclaration[112,136] kind="const"
    declarations: VariableDeclarator[118,135]
      id: Identifier[118,124] name="packed"
      init: Literal[127,135] value="packed" raw="\"packed\""
  body[7]: ExpressionStatement[137,160]
    expression: CallExpression[137,159]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments[0]: Identifier[149,155] name="packed"
      arguments[1]: Literal[157,158] value=0 raw="0"
  body[8]: TryStatement[162,234]
    block: BlockStatement[166,190]
      body: ExpressionStatement[169,188]
        expression: CallExpression[169,187]
          callee: MemberExpression[169,180]
            object: Identifier[169,176] name="console"
            property: Identifier[177,180] name="log"
          arguments: Identifier[181,186] name="later"
    handler: CatchClause[191,234]
      param: Identifier[198,203] name="error"
      body: BlockStatement[205,234]
        body: ExpressionStatement[208,232]
          expression: CallExpression[208,231]
            callee: MemberExpression[208,219]
              object: Identifier[208,215] name="console"
              property: Identifier[216,219] name="log"
            arguments: MemberExpression[220,230]
              object: Identifier[220,225] name="error"
              property: Identifier[226,230] name="name"
  body[9]: VariableDeclaration[235,257] kind="const"
    declarations: VariableDeclarator[241,256]
      id: Identifier[241,246] name="later"
      init: Literal[249,256] value="later" raw="\"later\""
  body[10]: ExpressionStatement[258,277]
    expression: CallExpression[258,276]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments: Identifier[270,275] name="later"
  body[11]: FunctionDeclaration[279,319]
    id: Identifier[288,296] name="captured"
    body: BlockStatement[299,319]
      body: ReturnStatement[302,317]
        argument: Identifier[309,316] name="forward"
  body[12]: TryStatement[320,397]
    block: BlockStatement[324,353]
      body: ExpressionStatement[327,351]
        expression: CallExpression[327,350]
          callee: MemberExpression[327,338]
            object: Identifier[327,334] name="console"
            property: Identifier[335,338] name="log"
          arguments: CallExpression[339,349]
            callee: Identifier[339,347] name="captured"
    handler: CatchClause[354,397]
      param: Identifier[361,366] name="error"
      body: BlockStatement[368,397]
        body: ExpressionStatement[371,395]
          expression: CallExpression[371,394]
            callee: MemberExpression[371,382]
              object: Identifier[371,378] name="console"
              property: Identifier[379,382] name="log"
            arguments: MemberExpression[383,393]
              object: Identifier[383,388] name="error"
              property: Identifier[389,393] name="name"
  body[13]: VariableDeclaration[398,424] kind="const"
    declarations: VariableDeclarator[404,423]
      id: Identifier[404,411] name="forward"
      init: Literal[414,423] value="forward" raw="\"forward\""
  body[14]: ExpressionStatement[425,449]
    expression: CallExpression[425,448]
      callee: MemberExpression[425,436]
        object: Identifier[425,432] name="console"
        property: Identifier[433,436] name="log"
      arguments: CallExpression[437,447]
        callee: Identifier[437,445] name="captured"
  body[15]: TryStatement[451,527]
    block: BlockStatement[455,483]
      body: ExpressionStatement[458,481]
        expression: CallExpression[458,480]
          callee: MemberExpression[458,469]
            object: Identifier[458,465] name="console"
            property: Identifier[466,469] name="log"
          arguments: CallExpression[470,479]
            callee: Identifier[470,477] name="hoisted"
    handler: CatchClause[484,527]
      param: Identifier[491,496] name="error"
      body: BlockStatement[498,527]
        body: ExpressionStatement[501,525]
          expression: CallExpression[501,524]
            callee: MemberExpression[501,512]
              object: Identifier[501,508] name="console"
              property: Identifier[509,512] name="log"
            arguments: MemberExpression[513,523]
              object: Identifier[513,518] name="error"
              property: Identifier[519,523] name="name"
  body[16]: VariableDeclaration[528,552] kind="const"
    declarations: VariableDeclarator[534,551]
      id: Identifier[534,540] name="future"
      init: Literal[543,551] value="future" raw="\"future\""
  body[17]: FunctionDeclaration[553,591]
    id: Identifier[562,569] name="hoisted"
    body: BlockStatement[572,591]
      body: ReturnStatement[575,589]
        argument: Identifier[582,588] name="future"
  body[18]: ExpressionStatement[592,615]
    expression: CallExpression[592,614]
      callee: MemberExpression[592,603]
        object: Identifier[592,599] name="console"
        property: Identifier[600,603] name="log"
      arguments: CallExpression[604,613]
        callee: Identifier[604,611] name="hoisted"
  body[19]: VariableDeclaration[617,640] kind="let"
    declarations: VariableDeclarator[621,639]
      id: Identifier[621,628] name="mutable"
      init: Literal[631,639] value="before" raw="\"before\""
  body[20]: FunctionDeclaration[641,682]
    id: Identifier[650,656] name="mutate"
    body: BlockStatement[659,682]
      body: ExpressionStatement[662,680]
        expression: AssignmentExpression[662,679] operator="="
          left: Identifier[662,669] name="mutable"
          right: Literal[672,679] value="after" raw="\"after\""
  body[21]: ExpressionStatement[683,692]
    expression: CallExpression[683,691]
      callee: Identifier[683,689] name="mutate"
  body[22]: ExpressionStatement[693,714]
    expression: CallExpression[693,713]
      callee: MemberExpression[693,704]
        object: Identifier[693,700] name="console"
        property: Identifier[701,704] name="log"
      arguments: Identifier[705,712] name="mutable"
```

## prints {"mode":"beautify"}: code

```
const foo = "value";
console.log(foo);
const bar = "some-url";
console.log(bar);
const a = "x";
console.log(a);
const packed = "packed";
console.log(packed, 0);

try {
  console.log(later);
} catch (error) {
  console.log(error.name);
}
const later = "later";
console.log(later);

function captured() {
  return forward;
}
try {
  console.log(captured());
} catch (error) {
  console.log(error.name);
}
const forward = "forward";
console.log(captured());

try {
  console.log(hoisted());
} catch (error) {
  console.log(error.name);
}
const future = "future";
function hoisted() {
  return future;
}
console.log(hoisted());

let mutable = "before";
function mutate() {
  mutable = "after";
}
mutate();
console.log(mutable);
```

## prints {"mode":"minify"}: code

```
const foo="value";console.log(foo);const bar="some-url";console.log(bar);const a="x";console.log(a);const packed="packed";console.log(packed,0);try{console.log(later)}catch(error){console.log(error.name)}const later="later";console.log(later);function captured(){return forward}try{console.log(captured())}catch(error){console.log(error.name)}const forward="forward";console.log(captured());try{console.log(hoisted())}catch(error){console.log(error.name)}const future="future";function hoisted(){return future}console.log(hoisted());let mutable="before";function mutate(){mutable="after"}mutate();console.log(mutable);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const foo="value";console.log("value");const bar="some-url";console.log("some-url");const a="x";console.log(a);const packed="packed";console.log(packed,0);try{console.log(later)}catch(error){console.log(error.name)}const later="later";console.log("later");function captured(){return forward}try{console.log(captured())}catch(error){console.log(error.name)}const forward="forward";console.log(captured());try{console.log(hoisted())}catch(error){console.log(error.name)}const future="future";function hoisted(){return future}console.log(hoisted());let mutable="before";function mutate(){mutable="after"}mutate(),console.log(mutable);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const foo="value";console.log("value");const bar="some-url";console.log("some-url");const a="x";console.log(a);const packed="packed";console.log(packed,0);try{console.log(later)}catch(o){console.log(o.name)}const later="later";console.log("later");function captured(){return forward}try{console.log(captured())}catch(o){console.log(o.name)}const forward="forward";console.log(captured());try{console.log(hoisted())}catch(o){console.log(o.name)}const future="future";function hoisted(){return future}console.log(hoisted());let mutable="before";function mutate(){mutable="after"}mutate(),console.log(mutable);
```

## prints {"mode":"copy"}: code

```
const foo = "value";
console.log(foo);
const bar = "some-url";
console.log(bar);
const a = "x";
console.log(a);
const packed = "packed";
console.log(packed, 0);

try {
	console.log(later);
} catch (error) {
	console.log(error.name);
}
const later = "later";
console.log(later);

function captured() {
	return forward;
}
try {
	console.log(captured());
} catch (error) {
	console.log(error.name);
}
const forward = "forward";
console.log(captured());

try {
	console.log(hoisted());
} catch (error) {
	console.log(error.name);
}
const future = "future";
function hoisted() {
	return future;
}
console.log(hoisted());

let mutable = "before";
function mutate() {
	mutable = "after";
}
mutate();
console.log(mutable);

```
