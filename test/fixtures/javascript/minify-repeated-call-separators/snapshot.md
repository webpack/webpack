## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] name[26,33] .[33,34] name[34,37] ([37,38] string[38,46|39,45]="report" ,[46,47] name[48,54] ([54,55] name[55,60] )[60,61] )[61,62] ;[62,63] }[64,65] name[66,72] ([72,73] num[73,74] )[74,75] ;[75,76] name[77,83] ([83,84] num[84,85] )[85,86] ;[86,87] name[89,92] name[93,98] =[99,100] num[101,102] ;[102,103] name[104,110] .[110,111] name[111,125] ([125,126] name[126,136] ,[136,137] string[138,153|139,152]="argumentValue" ,[153,154] {[155,156] name[158,170] :[170,171] true[172,176] ,[176,177] name[179,182] ([182,183] )[183,184] {[185,186] name[189,196] .[196,197] name[197,200] ([200,201] string[201,207|202,206]="read" ,[207,208] ++/--[209,211] name[211,216] )[216,217] ;[217,218] return[221,227] name[228,233] ;[233,234] }[236,237] }[238,239] )[239,240] ;[240,241] name[242,248] ([248,249] name[249,262] )[262,263] ;[263,264] name[265,271] ([271,272] num[272,273] )[273,274] ;[274,275] function[277,285] name[286,291] ([291,292] name[292,297] )[297,298] {[299,300] name[302,309] .[309,310] name[310,313] ([313,314] string[314,321|315,320]="check" ,[321,322] name[323,328] )[328,329] ;[329,330] return[332,338] name[339,344] ;[344,345] }[346,347] name[348,355] .[355,356] name[356,359] ([359,360] name[360,365] ([365,366] num[366,367] )[367,368] &&[369,371] true[372,376] ||[377,379] name[380,385] ([385,386] num[386,387] )[387,388] )[388,389] ;[389,390] name[391,398] .[398,399] name[399,402] ([402,403] name[403,408] ([408,409] num[409,410] )[410,411] &&[412,414] true[415,419] ||[420,422] name[423,428] ([428,429] num[429,430] )[430,431] )[431,432] ;[432,433] const[435,440] name[441,450] =[451,452] {[453,454] name[456,463] ([463,464] )[464,465] {[466,467] name[470,477] .[477,478] name[478,481] ([481,482] string[482,491|483,490]="convert" )[491,492] ;[492,493] return[496,502] num[503,504] ;[504,505] }[507,508] }[509,510] ;[510,511] name[512,518] ([518,519] name[519,528] )[528,529] ;[529,530] name[531,537] ([537,538] num[538,539] )[539,540] ;[540,541] name[543,550] .[550,551] name[551,554] ([554,555] num[555,556] ,[556,557] num[558,559] )[559,560] ;[560,561] name[562,569] .[569,570] name[570,573] ([573,574] num[574,575] ,[575,576] num[577,578] )[578,579] ;[579,580] end=581
```

## parses: tree

```
Program[0,581] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,15] name="report"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,65]
      body: ExpressionStatement[26,63]
        expression: CallExpression[26,62]
          callee: MemberExpression[26,37]
            object: Identifier[26,33] name="console"
            property: Identifier[34,37] name="log"
          arguments[0]: Literal[38,46] value="report" raw="\"report\""
          arguments[1]: CallExpression[48,61]
            callee: Identifier[48,54] name="Number"
            arguments: Identifier[55,60] name="value"
  body[1]: ExpressionStatement[66,76]
    expression: CallExpression[66,75]
      callee: Identifier[66,72] name="report"
      arguments: Literal[73,74] value=1 raw="1"
  body[2]: ExpressionStatement[77,87]
    expression: CallExpression[77,86]
      callee: Identifier[77,83] name="report"
      arguments: Literal[84,85] value=2 raw="2"
  body[3]: VariableDeclaration[89,103] kind="let"
    declarations: VariableDeclarator[93,102]
      id: Identifier[93,98] name="reads"
      init: Literal[101,102] value=0 raw="0"
  body[4]: ExpressionStatement[104,241]
    expression: CallExpression[104,240]
      callee: MemberExpression[104,125]
        object: Identifier[104,110] name="Object"
        property: Identifier[111,125] name="defineProperty"
      arguments[0]: Identifier[126,136] name="globalThis"
      arguments[1]: Literal[138,153] value="argumentValue" raw="\"argumentValue\""
      arguments[2]: ObjectExpression[155,239]
        properties[0]: Property[158,176] kind="init"
          key: Identifier[158,170] name="configurable"
          value: Literal[172,176] value=true raw="true"
        properties[1]: Property[179,237] method kind="init"
          key: Identifier[179,182] name="get"
          value: FunctionExpression[182,237]
            body: BlockStatement[185,237]
              body[0]: ExpressionStatement[189,218]
                expression: CallExpression[189,217]
                  callee: MemberExpression[189,200]
                    object: Identifier[189,196] name="console"
                    property: Identifier[197,200] name="log"
                  arguments[0]: Literal[201,207] value="read" raw="\"read\""
                  arguments[1]: UpdateExpression[209,216] prefix operator="++"
                    argument: Identifier[211,216] name="reads"
              body[1]: ReturnStatement[221,234]
                argument: Identifier[228,233] name="reads"
  body[5]: ExpressionStatement[242,264]
    expression: CallExpression[242,263]
      callee: Identifier[242,248] name="report"
      arguments: Identifier[249,262] name="argumentValue"
  body[6]: ExpressionStatement[265,275]
    expression: CallExpression[265,274]
      callee: Identifier[265,271] name="report"
      arguments: Literal[272,273] value=5 raw="5"
  body[7]: FunctionDeclaration[277,347]
    id: Identifier[286,291] name="check"
    params: Identifier[292,297] name="value"
    body: BlockStatement[299,347]
      body[0]: ExpressionStatement[302,330]
        expression: CallExpression[302,329]
          callee: MemberExpression[302,313]
            object: Identifier[302,309] name="console"
            property: Identifier[310,313] name="log"
          arguments[0]: Literal[314,321] value="check" raw="\"check\""
          arguments[1]: Identifier[323,328] name="value"
      body[1]: ReturnStatement[332,345]
        argument: Identifier[339,344] name="value"
  body[8]: ExpressionStatement[348,390]
    expression: CallExpression[348,389]
      callee: MemberExpression[348,359]
        object: Identifier[348,355] name="console"
        property: Identifier[356,359] name="log"
      arguments: LogicalExpression[360,388] operator="||"
        left: LogicalExpression[360,376] operator="&&"
          left: CallExpression[360,368]
            callee: Identifier[360,365] name="check"
            arguments: Literal[366,367] value=1 raw="1"
          right: Literal[372,376] value=true raw="true"
        right: CallExpression[380,388]
          callee: Identifier[380,385] name="check"
          arguments: Literal[386,387] value=2 raw="2"
  body[9]: ExpressionStatement[391,433]
    expression: CallExpression[391,432]
      callee: MemberExpression[391,402]
        object: Identifier[391,398] name="console"
        property: Identifier[399,402] name="log"
      arguments: LogicalExpression[403,431] operator="||"
        left: LogicalExpression[403,419] operator="&&"
          left: CallExpression[403,411]
            callee: Identifier[403,408] name="check"
            arguments: Literal[409,410] value=2 raw="2"
          right: Literal[415,419] value=true raw="true"
        right: CallExpression[423,431]
          callee: Identifier[423,428] name="check"
          arguments: Literal[429,430] value=1 raw="1"
  body[10]: VariableDeclaration[435,511] kind="const"
    declarations: VariableDeclarator[441,510]
      id: Identifier[441,450] name="converted"
      init: ObjectExpression[453,510]
        properties: Property[456,508] method kind="init"
          key: Identifier[456,463] name="valueOf"
          value: FunctionExpression[463,508]
            body: BlockStatement[466,508]
              body[0]: ExpressionStatement[470,493]
                expression: CallExpression[470,492]
                  callee: MemberExpression[470,481]
                    object: Identifier[470,477] name="console"
                    property: Identifier[478,481] name="log"
                  arguments: Literal[482,491] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[496,505]
                argument: Literal[503,504] value=7 raw="7"
  body[11]: ExpressionStatement[512,530]
    expression: CallExpression[512,529]
      callee: Identifier[512,518] name="report"
      arguments: Identifier[519,528] name="converted"
  body[12]: ExpressionStatement[531,541]
    expression: CallExpression[531,540]
      callee: Identifier[531,537] name="report"
      arguments: Literal[538,539] value=8 raw="8"
  body[13]: ExpressionStatement[543,561]
    expression: CallExpression[543,560]
      callee: MemberExpression[543,554]
        object: Identifier[543,550] name="console"
        property: Identifier[551,554] name="log"
      arguments[0]: Literal[555,556] value=1 raw="1"
      arguments[1]: Literal[558,559] value=2 raw="2"
  body[14]: ExpressionStatement[562,580]
    expression: CallExpression[562,579]
      callee: MemberExpression[562,573]
        object: Identifier[562,569] name="console"
        property: Identifier[570,573] name="log"
      arguments[0]: Literal[574,575] value=3 raw="3"
      arguments[1]: Literal[577,578] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function report(value) {
  console.log("report", Number(value));
}
report(1);
report(2);

let reads = 0;
Object.defineProperty(
  globalThis,
  "argumentValue",
  {
    configurable: true,
    get() {
      console.log("read", ++reads);
      return reads;
    },
  }
);
report(argumentValue);
report(5);

function check(value) {
  console.log("check", value);
  return value;
}
console.log(check(1) && true || check(2));
console.log(check(2) && true || check(1));

const converted = {
  valueOf() {
    console.log("convert");
    return 7;
  },
};
report(converted);
report(8);

console.log(1, 2);
console.log(3, 4);
```

## prints {"mode":"minify"}: code

```
function report(value){console.log("report",Number(value))}report(1);report(2);let reads=0;Object.defineProperty(globalThis,"argumentValue",{configurable:true,get(){console.log("read",++reads);return reads}});report(argumentValue);report(5);function check(value){console.log("check",value);return value}console.log(check(1)&&true||check(2));console.log(check(2)&&true||check(1));const converted={valueOf(){console.log("convert");return 7}};report(converted);report(8);console.log(1,2);console.log(3,4);
```

## prints {"compress":{"defaults":false,"sequences":true},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
function report(value){console.log("report",Number(value))}report(1);report(2);let reads=0;Object.defineProperty(globalThis,"argumentValue",{configurable:!0,get(){return console.log("read",++reads),reads}});report(argumentValue);report(5);function check(value){return console.log("check",value),value}console.log(check(1)&&!0||check(2));console.log(check(2)&&!0||check(1));const converted={valueOf:()=>(console.log("convert"),7)};report(converted);report(8);console.log(1,2),console.log(3,4);
```

## prints {"mode":"copy"}: code

```
function report(value) {
	console.log("report", Number(value));
}
report(1);
report(2);

let reads = 0;
Object.defineProperty(globalThis, "argumentValue", {
	configurable: true,
	get() {
		console.log("read", ++reads);
		return reads;
	}
});
report(argumentValue);
report(5);

function check(value) {
	console.log("check", value);
	return value;
}
console.log(check(1) && true || check(2));
console.log(check(2) && true || check(1));

const converted = {
	valueOf() {
		console.log("convert");
		return 7;
	}
};
report(converted);
report(8);

console.log(1, 2);
console.log(3, 4);

```
