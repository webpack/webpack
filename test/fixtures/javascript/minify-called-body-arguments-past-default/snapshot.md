## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,106|81,106|79,81]// const[107,112] name[113,116] =[117,118] [[119,120] ][120,121] ;[121,122] const[123,128] name[129,133] =[134,135] ([136,137] name[137,142] )[142,143] =>[144,146] name[147,150] .[150,151] name[151,155] ([155,156] name[156,161] )[161,162] ;[162,163] function[164,172] name[173,177] ([177,178] )[178,179] {[180,181] ([183,184] function[184,192] ([193,194] name[194,199] =[200,201] num[202,203] )[203,204] {[205,206] name[209,213] ([213,214] string[214,220|215,219]="body" )[220,221] ;[221,222] }[224,225] )[225,226] ([226,227] num[227,228] ,[228,229] name[230,234] ([234,235] string[235,241|236,240]="past" )[241,242] )[242,243] ;[243,244] name[246,250] ([250,251] string[251,258|252,257]="after" )[258,259] ;[259,260] }[261,262] function[263,271] name[272,279] ([279,280] )[280,281] {[282,283] ([285,286] function[286,294] ([295,296] name[296,301] ,[301,302] name[303,309] =[310,311] num[312,313] )[313,314] {[315,316] name[319,323] ([323,324] name[324,329] )[329,330] ;[330,331] }[333,334] )[334,335] ([335,336] string[336,342|337,341]="read" ,[342,343] num[344,345] ,[345,346] name[347,351] ([351,352] string[352,359|353,358]="third" )[359,360] )[360,361] ;[361,362] name[364,368] ([368,369] string[369,376|370,375]="after" )[376,377] ;[377,378] }[379,380] function[381,389] name[390,397] ([397,398] )[398,399] {[400,401] ([403,404] function[404,412] ([413,414] name[414,419] =[420,421] num[422,423] )[423,424] {[425,426] name[429,433] ([433,434] string[434,441|435,440]="never" )[441,442] ;[442,443] }[445,446] )[446,447] ([447,448] num[448,449] ,[449,450] num[451,452] ,[452,453] name[454,461] )[461,462] ;[462,463] name[465,469] ([469,470] string[470,477|471,476]="never" )[477,478] ;[478,479] }[480,481] name[482,486] ([486,487] )[487,488] ;[488,489] name[490,497] ([497,498] )[498,499] ;[499,500] try[501,504] {[505,506] name[508,515] ([515,516] )[516,517] ;[517,518] }[519,520] catch[521,526] ([527,528] name[528,533] )[533,534] {[535,536] name[538,542] ([542,543] name[543,548] .[548,549] name[549,553] )[553,554] ;[554,555] }[556,557] name[558,565] .[565,566] name[566,569] ([569,570] name[570,573] .[573,574] name[574,578] ([578,579] )[579,580] )[580,581] ;[581,582] end=583
```

## parses: tree

```
Program[0,583] sourceType="module"
  body[0]: VariableDeclaration[107,122] kind="const"
    declarations: VariableDeclarator[113,121]
      id: Identifier[113,116] name="log"
      init: ArrayExpression[119,121]
  body[1]: VariableDeclaration[123,163] kind="const"
    declarations: VariableDeclarator[129,162]
      id: Identifier[129,133] name="pass"
      init: ArrowFunctionExpression[136,162] expression
        params: Identifier[137,142] name="value"
        body: CallExpression[147,162]
          callee: MemberExpression[147,155]
            object: Identifier[147,150] name="log"
            property: Identifier[151,155] name="push"
          arguments: Identifier[156,161] name="value"
  body[2]: FunctionDeclaration[164,262]
    id: Identifier[173,177] name="past"
    body: BlockStatement[180,262]
      body[0]: ExpressionStatement[183,244]
        expression: CallExpression[183,243]
          callee: FunctionExpression[184,225]
            params: AssignmentPattern[194,203]
              left: Identifier[194,199] name="first"
              right: Literal[202,203] value=0 raw="0"
            body: BlockStatement[205,225]
              body: ExpressionStatement[209,222]
                expression: CallExpression[209,221]
                  callee: Identifier[209,213] name="pass"
                  arguments: Literal[214,220] value="body" raw="\"body\""
          arguments[0]: Literal[227,228] value=0 raw="0"
          arguments[1]: CallExpression[230,242]
            callee: Identifier[230,234] name="pass"
            arguments: Literal[235,241] value="past" raw="\"past\""
      body[1]: ExpressionStatement[246,260]
        expression: CallExpression[246,259]
          callee: Identifier[246,250] name="pass"
          arguments: Literal[251,258] value="after" raw="\"after\""
  body[3]: FunctionDeclaration[263,380]
    id: Identifier[272,279] name="between"
    body: BlockStatement[282,380]
      body[0]: ExpressionStatement[285,362]
        expression: CallExpression[285,361]
          callee: FunctionExpression[286,334]
            params[0]: Identifier[296,301] name="first"
            params[1]: AssignmentPattern[303,313]
              left: Identifier[303,309] name="second"
              right: Literal[312,313] value=0 raw="0"
            body: BlockStatement[315,334]
              body: ExpressionStatement[319,331]
                expression: CallExpression[319,330]
                  callee: Identifier[319,323] name="pass"
                  arguments: Identifier[324,329] name="first"
          arguments[0]: Literal[336,342] value="read" raw="\"read\""
          arguments[1]: Literal[344,345] value=2 raw="2"
          arguments[2]: CallExpression[347,360]
            callee: Identifier[347,351] name="pass"
            arguments: Literal[352,359] value="third" raw="\"third\""
      body[1]: ExpressionStatement[364,378]
        expression: CallExpression[364,377]
          callee: Identifier[364,368] name="pass"
          arguments: Literal[369,376] value="after" raw="\"after\""
  body[4]: FunctionDeclaration[381,481]
    id: Identifier[390,397] name="unknown"
    body: BlockStatement[400,481]
      body[0]: ExpressionStatement[403,463]
        expression: CallExpression[403,462]
          callee: FunctionExpression[404,446]
            params: AssignmentPattern[414,423]
              left: Identifier[414,419] name="first"
              right: Literal[422,423] value=0 raw="0"
            body: BlockStatement[425,446]
              body: ExpressionStatement[429,443]
                expression: CallExpression[429,442]
                  callee: Identifier[429,433] name="pass"
                  arguments: Literal[434,441] value="never" raw="\"never\""
          arguments[0]: Literal[448,449] value=0 raw="0"
          arguments[1]: Literal[451,452] value=1 raw="1"
          arguments[2]: Identifier[454,461] name="missing"
      body[1]: ExpressionStatement[465,479]
        expression: CallExpression[465,478]
          callee: Identifier[465,469] name="pass"
          arguments: Literal[470,477] value="never" raw="\"never\""
  body[5]: ExpressionStatement[482,489]
    expression: CallExpression[482,488]
      callee: Identifier[482,486] name="past"
  body[6]: ExpressionStatement[490,500]
    expression: CallExpression[490,499]
      callee: Identifier[490,497] name="between"
  body[7]: TryStatement[501,557]
    block: BlockStatement[505,520]
      body: ExpressionStatement[508,518]
        expression: CallExpression[508,517]
          callee: Identifier[508,515] name="unknown"
    handler: CatchClause[521,557]
      param: Identifier[528,533] name="error"
      body: BlockStatement[535,557]
        body: ExpressionStatement[538,555]
          expression: CallExpression[538,554]
            callee: Identifier[538,542] name="pass"
            arguments: MemberExpression[543,553]
              object: Identifier[543,548] name="error"
              property: Identifier[549,553] name="name"
  body[8]: ExpressionStatement[558,582]
    expression: CallExpression[558,581]
      callee: MemberExpression[558,569]
        object: Identifier[558,565] name="console"
        property: Identifier[566,569] name="log"
      arguments: CallExpression[570,580]
        callee: MemberExpression[570,578]
          object: Identifier[570,573] name="log"
          property: Identifier[574,578] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const pass = (value) => log.push(value);
function past() {
  (
    function (first = 0) {
      pass("body");
    }
  )(0, pass("past"));
  pass("after");
}
function between() {
  (
    function (first, second = 0) {
      pass(first);
    }
  )("read", 2, pass("third"));
  pass("after");
}
function unknown() {
  (
    function (first = 0) {
      pass("never");
    }
  )(0, 1, missing);
  pass("never");
}
past();
between();
try {
  unknown();
} catch (error) {
  pass(error.name);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const pass=value=>log.push(value);function past(){(function(first=0){pass("body")})(0,pass("past"));pass("after")}function between(){(function(first,second=0){pass(first)})("read",2,pass("third"));pass("after")}function unknown(){(function(first=0){pass("never")})(0,1,missing);pass("never")}past();between();try{unknown()}catch(error){pass(error.name)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],pass=value=>log.push(value);function past(){pass("past"),pass("body"),pass("after")}function between(){pass("third"),pass("read"),pass("after")}function unknown(){missing,pass("never"),pass("never")}past(),between();try{unknown()}catch(error){pass(error.name)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// What a call passes past a parameter nothing reads runs, whether or not that
// parameter has a default.
const log = [];
const pass = (value) => log.push(value);
function past() {
	(function (first = 0) {
		pass("body");
	})(0, pass("past"));
	pass("after");
}
function between() {
	(function (first, second = 0) {
		pass(first);
	})("read", 2, pass("third"));
	pass("after");
}
function unknown() {
	(function (first = 0) {
		pass("never");
	})(0, 1, missing);
	pass("never");
}
past();
between();
try {
	unknown();
} catch (error) {
	pass(error.name);
}
console.log(log.join());

```
