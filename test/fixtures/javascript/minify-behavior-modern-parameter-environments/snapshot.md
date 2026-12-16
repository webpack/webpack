## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] =[17,18] num[19,20] ,[20,21] name[22,26] =[27,28] ([29,30] )[30,31] =>[32,34] name[35,40] )[40,41] {[42,43] var[45,48] name[49,54] ;[54,55] const[57,62] name[63,71] =[72,73] ([74,75] )[75,76] =>[77,79] name[80,85] ;[85,86] name[88,93] ++/--[93,95] ;[95,96] name[98,105] .[105,106] name[106,109] ([109,110] string[110,120|111,119]="separate" ,[120,121] name[122,126] ([126,127] )[127,128] ,[128,129] name[130,138] ([138,139] )[139,140] )[140,141] ;[141,142] }[143,144] )[144,145] ([145,146] )[146,147] ;[147,148] ([149,150] function[150,158] ([159,160] {[160,161] name[162,167] =[168,169] num[170,171] }[172,173] =[174,175] {[176,177] }[177,178] ,[178,179] name[180,184] =[185,186] ([187,188] )[188,189] =>[190,192] name[193,198] )[198,199] {[200,201] var[203,206] name[207,212] ;[212,213] name[215,220] =[221,222] num[223,224] ;[224,225] name[227,234] .[234,235] name[235,238] ([238,239] string[239,248|240,247]="pattern" ,[248,249] name[250,254] ([254,255] )[255,256] ,[256,257] name[258,263] )[263,264] ;[264,265] }[266,267] )[267,268] ([268,269] )[269,270] ;[270,271] try[272,275] {[276,277] ([279,280] function[280,288] ([289,290] name[290,295] =[296,297] name[298,303] ,[303,304] name[305,310] =[311,312] num[313,314] )[314,315] {[316,317] name[318,325] .[325,326] name[326,329] ([329,330] name[330,335] ,[335,336] name[337,342] )[342,343] ;[343,344] }[345,346] )[346,347] ([347,348] )[348,349] ;[349,350] }[351,352] catch[353,358] ([359,360] name[360,365] )[365,366] {[367,368] name[369,376] .[376,377] name[377,380] ([380,381] string[381,388|382,387]="later" ,[388,389] name[390,395] .[395,396] name[396,400] )[400,401] ;[401,402] }[403,404] ([405,406] function[406,414] ([415,416] name[416,421] =[422,423] name[424,428] ([428,429] string[429,432|430,431]="2" )[432,433] ,[433,434] name[435,439] =[440,441] ([442,443] )[443,444] =>[445,447] name[448,453] )[453,454] {[455,456] var[458,461] name[462,467] ;[467,468] name[470,474] ([474,475] string[475,486|476,485]="value = 4" )[486,487] ;[487,488] name[490,497] .[497,498] name[498,501] ([501,502] string[502,508|503,507]="eval" ,[508,509] name[510,514] ([514,515] )[515,516] ,[516,517] name[518,523] )[523,524] ;[524,525] }[526,527] )[527,528] ([528,529] )[529,530] ;[530,531] name[532,535] name[536,545] =[546,547] [[548,549] ][549,550] ;[550,551] for[552,555] ([556,557] name[557,560] name[561,566] name[567,569] [[570,571] num[571,572] ,[572,573] num[574,575] ,[575,576] num[577,578] ][578,579] )[579,580] name[581,590] .[590,591] name[591,595] ([595,596] ([596,597] )[597,598] =>[599,601] name[602,607] )[607,608] ;[608,609] name[610,617] .[617,618] name[618,621] ([621,622] name[622,631] .[631,632] name[632,635] ([635,636] name[636,640] =>[641,643] name[644,648] ([648,649] )[649,650] )[650,651] .[651,652] name[652,656] ([656,657] string[657,660|658,659]="|" )[660,661] )[661,662] ;[662,663] end=664
```

## parses: tree

```
Program[0,664] sourceType="module"
  body[0]: ExpressionStatement[0,148]
    expression: CallExpression[0,147]
      callee: FunctionExpression[1,144]
        params[0]: AssignmentPattern[11,20]
          left: Identifier[11,16] name="value"
          right: Literal[19,20] value=1 raw="1"
        params[1]: AssignmentPattern[22,40]
          left: Identifier[22,26] name="read"
          right: ArrowFunctionExpression[29,40] expression
            body: Identifier[35,40] name="value"
        body: BlockStatement[42,144]
          body[0]: VariableDeclaration[45,55] kind="var"
            declarations: VariableDeclarator[49,54]
              id: Identifier[49,54] name="value"
          body[1]: VariableDeclaration[57,86] kind="const"
            declarations: VariableDeclarator[63,85]
              id: Identifier[63,71] name="bodyRead"
              init: ArrowFunctionExpression[74,85] expression
                body: Identifier[80,85] name="value"
          body[2]: ExpressionStatement[88,96]
            expression: UpdateExpression[88,95] operator="++"
              argument: Identifier[88,93] name="value"
          body[3]: ExpressionStatement[98,142]
            expression: CallExpression[98,141]
              callee: MemberExpression[98,109]
                object: Identifier[98,105] name="console"
                property: Identifier[106,109] name="log"
              arguments[0]: Literal[110,120] value="separate" raw="\"separate\""
              arguments[1]: CallExpression[122,128]
                callee: Identifier[122,126] name="read"
              arguments[2]: CallExpression[130,140]
                callee: Identifier[130,138] name="bodyRead"
  body[1]: ExpressionStatement[149,271]
    expression: CallExpression[149,270]
      callee: FunctionExpression[150,267]
        params[0]: AssignmentPattern[160,178]
          left: ObjectPattern[160,173]
            properties: Property[162,171] shorthand kind="init"
              key: Identifier[162,167] name="value"
              value: AssignmentPattern[162,171]
                left: Identifier[162,167] name="value"
                right: Literal[170,171] value=3 raw="3"
          right: ObjectExpression[176,178]
        params[1]: AssignmentPattern[180,198]
          left: Identifier[180,184] name="read"
          right: ArrowFunctionExpression[187,198] expression
            body: Identifier[193,198] name="value"
        body: BlockStatement[200,267]
          body[0]: VariableDeclaration[203,213] kind="var"
            declarations: VariableDeclarator[207,212]
              id: Identifier[207,212] name="value"
          body[1]: ExpressionStatement[215,225]
            expression: AssignmentExpression[215,224] operator="="
              left: Identifier[215,220] name="value"
              right: Literal[223,224] value=5 raw="5"
          body[2]: ExpressionStatement[227,265]
            expression: CallExpression[227,264]
              callee: MemberExpression[227,238]
                object: Identifier[227,234] name="console"
                property: Identifier[235,238] name="log"
              arguments[0]: Literal[239,248] value="pattern" raw="\"pattern\""
              arguments[1]: CallExpression[250,256]
                callee: Identifier[250,254] name="read"
              arguments[2]: Identifier[258,263] name="value"
  body[2]: TryStatement[272,404]
    block: BlockStatement[276,352]
      body: ExpressionStatement[279,350]
        expression: CallExpression[279,349]
          callee: FunctionExpression[280,346]
            params[0]: AssignmentPattern[290,303]
              left: Identifier[290,295] name="first"
              right: Identifier[298,303] name="later"
            params[1]: AssignmentPattern[305,314]
              left: Identifier[305,310] name="later"
              right: Literal[313,314] value=2 raw="2"
            body: BlockStatement[316,346]
              body: ExpressionStatement[318,344]
                expression: CallExpression[318,343]
                  callee: MemberExpression[318,329]
                    object: Identifier[318,325] name="console"
                    property: Identifier[326,329] name="log"
                  arguments[0]: Identifier[330,335] name="first"
                  arguments[1]: Identifier[337,342] name="later"
    handler: CatchClause[353,404]
      param: Identifier[360,365] name="error"
      body: BlockStatement[367,404]
        body: ExpressionStatement[369,402]
          expression: CallExpression[369,401]
            callee: MemberExpression[369,380]
              object: Identifier[369,376] name="console"
              property: Identifier[377,380] name="log"
            arguments[0]: Literal[381,388] value="later" raw="\"later\""
            arguments[1]: MemberExpression[390,400]
              object: Identifier[390,395] name="error"
              property: Identifier[396,400] name="name"
  body[3]: ExpressionStatement[405,531]
    expression: CallExpression[405,530]
      callee: FunctionExpression[406,527]
        params[0]: AssignmentPattern[416,433]
          left: Identifier[416,421] name="value"
          right: CallExpression[424,433]
            callee: Identifier[424,428] name="eval"
            arguments: Literal[429,432] value="2" raw="\"2\""
        params[1]: AssignmentPattern[435,453]
          left: Identifier[435,439] name="read"
          right: ArrowFunctionExpression[442,453] expression
            body: Identifier[448,453] name="value"
        body: BlockStatement[455,527]
          body[0]: VariableDeclaration[458,468] kind="var"
            declarations: VariableDeclarator[462,467]
              id: Identifier[462,467] name="value"
          body[1]: ExpressionStatement[470,488]
            expression: CallExpression[470,487]
              callee: Identifier[470,474] name="eval"
              arguments: Literal[475,486] value="value = 4" raw="\"value = 4\""
          body[2]: ExpressionStatement[490,525]
            expression: CallExpression[490,524]
              callee: MemberExpression[490,501]
                object: Identifier[490,497] name="console"
                property: Identifier[498,501] name="log"
              arguments[0]: Literal[502,508] value="eval" raw="\"eval\""
              arguments[1]: CallExpression[510,516]
                callee: Identifier[510,514] name="read"
              arguments[2]: Identifier[518,523] name="value"
  body[4]: VariableDeclaration[532,551] kind="let"
    declarations: VariableDeclarator[536,550]
      id: Identifier[536,545] name="callbacks"
      init: ArrayExpression[548,550]
  body[5]: ForOfStatement[552,609]
    left: VariableDeclaration[557,566] kind="let"
      declarations: VariableDeclarator[561,566]
        id: Identifier[561,566] name="value"
    right: ArrayExpression[570,579]
      elements[0]: Literal[571,572] value=1 raw="1"
      elements[1]: Literal[574,575] value=2 raw="2"
      elements[2]: Literal[577,578] value=3 raw="3"
    body: ExpressionStatement[581,609]
      expression: CallExpression[581,608]
        callee: MemberExpression[581,595]
          object: Identifier[581,590] name="callbacks"
          property: Identifier[591,595] name="push"
        arguments: ArrowFunctionExpression[596,607] expression
          body: Identifier[602,607] name="value"
  body[6]: ExpressionStatement[610,663]
    expression: CallExpression[610,662]
      callee: MemberExpression[610,621]
        object: Identifier[610,617] name="console"
        property: Identifier[618,621] name="log"
      arguments: CallExpression[622,661]
        callee: MemberExpression[622,656]
          object: CallExpression[622,651]
            callee: MemberExpression[622,635]
              object: Identifier[622,631] name="callbacks"
              property: Identifier[632,635] name="map"
            arguments: ArrowFunctionExpression[636,650] expression
              params: Identifier[636,640] name="read"
              body: CallExpression[644,650]
                callee: Identifier[644,648] name="read"
          property: Identifier[652,656] name="join"
        arguments: Literal[657,660] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
(
  function (value = 1, read = () => value) {
    var value;
    const bodyRead = () => value;
    value++;
    console.log("separate", read(), bodyRead());
  }
)();
(
  function ({ value = 3 } = {}, read = () => value) {
    var value;
    value = 5;
    console.log("pattern", read(), value);
  }
)();
try {
  (
    function (first = later, later = 2) {
      console.log(first, later);
    }
  )();
} catch (error) {
  console.log("later", error.name);
}
(
  function (value = eval("2"), read = () => value) {
    var value;
    eval("value = 4");
    console.log("eval", read(), value);
  }
)();
let callbacks = [];
for (let value of [1, 2, 3]) callbacks.push(() => value);
console.log(callbacks.map((read) => read()).join("|"));
```

## prints {"mode":"minify"}: code

```
(function(value=1,read=()=>value){var value;const bodyRead=()=>value;value++;console.log("separate",read(),bodyRead())})();(function({value=3}={},read=()=>value){var value;value=5;console.log("pattern",read(),value)})();try{(function(first=later,later=2){console.log(first,later)})()}catch(error){console.log("later",error.name)}(function(value=eval("2"),read=()=>value){var value;eval("value = 4");console.log("eval",read(),value)})();let callbacks=[];for(let value of[1,2,3])callbacks.push(()=>value);console.log(callbacks.map(read=>read()).join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
(function(value=1,read=()=>value){var value;const bodyRead=()=>value;value++;console.log("separate",read(),bodyRead())})();(function({value=3}={},read=()=>value){var value;value=5;console.log("pattern",read(),value)})();try{(function(first=later,later=2){console.log(first,later)})()}catch(error){console.log("later",error.name)}(function(value=eval("2"),read=()=>value){var value;eval("value = 4");console.log("eval",read(),value)})();let callbacks=[];for(let value of[1,2,3])callbacks.push(()=>value);console.log(callbacks.map(read=>read()).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
!function(value=1,read=()=>value){var value;value++,console.log("separate",read(),value)}(),function({value=3}={},read=()=>value){var value=5;console.log("pattern",read(),value)}();try{!function(first=later,later=2){console.log(first,later)}()}catch(error){console.log("later",error.name)}!function(value=eval("2"),read=()=>value){var value;eval("value = 4"),console.log("eval",read(),value)}();let callbacks=[];for(let value of[1,2,3])callbacks.push(()=>value);console.log(callbacks.map(read=>read()).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
!function(value=1,a=()=>value){var value;value++,console.log("separate",a(),value)}(),function({value=3}={},a=()=>value){var value=5;console.log("pattern",a(),value)}();try{!function(a=e,e=2){console.log(a,e)}()}catch(a){console.log("later",a.name)}!function(value=eval("2"),read=()=>value){var value;eval("value = 4"),console.log("eval",read(),value)}();let callbacks=[];for(let value of[1,2,3])callbacks.push(()=>value);console.log(callbacks.map(a=>a()).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
!function(value=1,read=()=>value){var value;value++,console.log("separate",read(),value)}(),function({value=3}={},read=()=>value){var value=5;console.log("pattern",read(),value)}();try{!function(first=later,later=2){console.log(first,later)}()}catch(error){console.log("later",error.name)}!function(value=eval("2"),read=()=>value){var value;eval("value = 4"),console.log("eval",read(),value)}();let callbacks=[];for(let value of[1,2,3])callbacks.push(()=>value);console.log(callbacks.map(read=>read()).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
!function(value=1,l=()=>value){var value
value++
console.log("separate",l(),value)}()
!function({value=3}={},l=()=>value){var value=5
console.log("pattern",l(),value)}()
try{!function(l=a,a=2){console.log(l,a)}()}catch(l){console.log("later",l.name)}!function(value=eval("2"),read=()=>value){var value
eval("value = 4")
console.log("eval",read(),value)}()
let callbacks=[]
for(let value of[1,2,3])callbacks.push(()=>value)
console.log(callbacks.map(l=>l()).join("|"))

```

## prints {"mode":"copy"}: code

```
(function (value = 1, read = () => value) {
	var value;
	const bodyRead = () => value;
	value++;
	console.log("separate", read(), bodyRead());
})();
(function ({ value = 3 } = {}, read = () => value) {
	var value;
	value = 5;
	console.log("pattern", read(), value);
})();
try {
	(function (first = later, later = 2) { console.log(first, later); })();
} catch (error) { console.log("later", error.name); }
(function (value = eval("2"), read = () => value) {
	var value;
	eval("value = 4");
	console.log("eval", read(), value);
})();
let callbacks = [];
for (let value of [1, 2, 3]) callbacks.push(() => value);
console.log(callbacks.map(read => read()).join("|"));

```
