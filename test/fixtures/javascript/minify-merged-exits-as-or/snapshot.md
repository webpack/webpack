## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] name[31,32] ,[32,33] name[34,35] ,[35,36] name[37,38] )[38,39] {[40,41] if[43,45] ([46,47] name[47,48] )[48,49] return[50,56] ;[56,57] if[59,61] ([62,63] name[63,64] )[64,65] return[66,72] ;[72,73] if[75,77] ([78,79] name[79,80] )[80,81] return[82,88] ;[88,89] name[91,94] .[94,95] name[95,99] ([99,100] string[100,105|101,104]="ran" )[105,106] ;[106,107] }[108,109] function[110,118] name[119,127] ([127,128] name[128,129] ,[129,130] name[131,132] )[132,133] {[134,135] if[137,139] ([140,141] name[141,142] </>/<=/>=[143,144] num[145,146] )[146,147] return[148,154] ;[154,155] if[157,159] ([160,161] name[161,162] .[162,163] name[163,164] )[164,165] return[166,172] ;[172,173] name[175,178] .[178,179] name[179,185] =[186,187] num[188,189] ;[189,190] }[191,192] name[193,200] ([200,201] num[201,202] ,[202,203] num[204,205] ,[205,206] num[207,208] )[208,209] ;[209,210] name[211,218] ([218,219] num[219,220] ,[220,221] num[222,223] ,[223,224] num[225,226] )[226,227] ;[227,228] name[229,236] ([236,237] num[237,238] ,[238,239] num[240,241] ,[241,242] num[243,244] )[244,245] ;[245,246] name[247,255] ([255,256] num[256,257] ,[257,258] name[259,262] )[262,263] ;[263,264] name[265,273] ([273,274] num[274,275] ,[275,276] name[277,280] )[280,281] ;[281,282] name[283,290] .[290,291] name[291,294] ([294,295] name[295,298] .[298,299] name[299,303] ([303,304] )[304,305] )[305,306] ;[306,307] end=308
```

## parses: tree

```
Program[0,308] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,109]
    id: Identifier[23,30] name="guarded"
    params[0]: Identifier[31,32] name="a"
    params[1]: Identifier[34,35] name="b"
    params[2]: Identifier[37,38] name="c"
    body: BlockStatement[40,109]
      body[0]: IfStatement[43,57]
        test: Identifier[47,48] name="a"
        consequent: ReturnStatement[50,57]
      body[1]: IfStatement[59,73]
        test: Identifier[63,64] name="b"
        consequent: ReturnStatement[66,73]
      body[2]: IfStatement[75,89]
        test: Identifier[79,80] name="c"
        consequent: ReturnStatement[82,89]
      body[3]: ExpressionStatement[91,107]
        expression: CallExpression[91,106]
          callee: MemberExpression[91,99]
            object: Identifier[91,94] name="log"
            property: Identifier[95,99] name="push"
          arguments: Literal[100,105] value="ran" raw="\"ran\""
  body[2]: FunctionDeclaration[110,192]
    id: Identifier[119,127] name="assigned"
    params[0]: Identifier[128,129] name="a"
    params[1]: Identifier[131,132] name="b"
    body: BlockStatement[134,192]
      body[0]: IfStatement[137,155]
        test: BinaryExpression[141,146] operator="<"
          left: Identifier[141,142] name="a"
          right: Literal[145,146] value=1 raw="1"
        consequent: ReturnStatement[148,155]
      body[1]: IfStatement[157,173]
        test: MemberExpression[161,164]
          object: Identifier[161,162] name="b"
          property: Identifier[163,164] name="c"
        consequent: ReturnStatement[166,173]
      body[2]: ExpressionStatement[175,190]
        expression: AssignmentExpression[175,189] operator="="
          left: MemberExpression[175,185]
            object: Identifier[175,178] name="log"
            property: Identifier[179,185] name="length"
          right: Literal[188,189] value=0 raw="0"
  body[3]: ExpressionStatement[193,210]
    expression: CallExpression[193,209]
      callee: Identifier[193,200] name="guarded"
      arguments[0]: Literal[201,202] value=0 raw="0"
      arguments[1]: Literal[204,205] value=0 raw="0"
      arguments[2]: Literal[207,208] value=0 raw="0"
  body[4]: ExpressionStatement[211,228]
    expression: CallExpression[211,227]
      callee: Identifier[211,218] name="guarded"
      arguments[0]: Literal[219,220] value=0 raw="0"
      arguments[1]: Literal[222,223] value=1 raw="1"
      arguments[2]: Literal[225,226] value=0 raw="0"
  body[5]: ExpressionStatement[229,246]
    expression: CallExpression[229,245]
      callee: Identifier[229,236] name="guarded"
      arguments[0]: Literal[237,238] value=0 raw="0"
      arguments[1]: Literal[240,241] value=0 raw="0"
      arguments[2]: Literal[243,244] value=1 raw="1"
  body[6]: ExpressionStatement[247,264]
    expression: CallExpression[247,263]
      callee: Identifier[247,255] name="assigned"
      arguments[0]: Literal[256,257] value=1 raw="1"
      arguments[1]: Identifier[259,262] name="log"
  body[7]: ExpressionStatement[265,282]
    expression: CallExpression[265,281]
      callee: Identifier[265,273] name="assigned"
      arguments[0]: Literal[274,275] value=0 raw="0"
      arguments[1]: Identifier[277,280] name="log"
  body[8]: ExpressionStatement[283,307]
    expression: CallExpression[283,306]
      callee: MemberExpression[283,294]
        object: Identifier[283,290] name="console"
        property: Identifier[291,294] name="log"
      arguments: CallExpression[295,305]
        callee: MemberExpression[295,303]
          object: Identifier[295,298] name="log"
          property: Identifier[299,303] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function guarded(a, b, c) {
  if (a) return;
  if (b) return;
  if (c) return;
  log.push("ran");
}
function assigned(a, b) {
  if (a < 1) return;
  if (b.c) return;
  log.length = 0;
}
guarded(0, 0, 0);
guarded(0, 1, 0);
guarded(0, 0, 1);
assigned(1, log);
assigned(0, log);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function guarded(a,b,c){if(a)return;if(b)return;if(c)return;log.push("ran")}function assigned(a,b){if(a<1)return;if(b.c)return;log.length=0}guarded(0,0,0);guarded(0,1,0);guarded(0,0,1);assigned(1,log);assigned(0,log);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function guarded(a,b,c){a||b||c||log.push("ran")}function assigned(a,b){a<1||b.c||(log.length=0)}guarded(0,0,0),guarded(0,1,0),guarded(0,0,1),assigned(1,log),assigned(0,log),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function guarded(a,b,c){a||b||c||log.push(`ran`)}function assigned(a,b){a<1||b.c||(log.length=0)}guarded(0,0,0),guarded(0,1,0),guarded(0,0,1),assigned(1,log),assigned(0,log),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function guarded(a, b, c) {
	if (a) return;
	if (b) return;
	if (c) return;
	log.push("ran");
}
function assigned(a, b) {
	if (a < 1) return;
	if (b.c) return;
	log.length = 0;
}
guarded(0, 0, 0);
guarded(0, 1, 0);
guarded(0, 0, 1);
assigned(1, log);
assigned(0, log);
console.log(log.join());

```
