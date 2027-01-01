## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ;[40,41] }[42,43] function[44,52] name[53,60] ([60,61] name[61,66] )[66,67] {[68,69] return[71,77] name[78,86] ([86,87] name[87,92] )[92,93] ;[93,94] }[95,96] try[97,100] {[101,102] ([104,105] class[105,110] extends[111,118] name[119,126] ([126,127] name[127,136] )[136,137] {[138,139] }[139,140] )[140,141] ;[141,142] name[144,151] .[151,152] name[152,155] ([155,156] string[156,176|157,175]="undefined accepted" )[176,177] ;[177,178] }[179,180] catch[181,186] ([187,188] name[188,193] )[193,194] {[195,196] name[198,205] .[205,206] name[206,209] ([209,210] string[210,221|211,220]="undefined" ,[221,222] name[223,228] .[228,229] name[229,233] )[233,234] ;[234,235] }[236,237] try[238,241] {[242,243] class[245,250] name[251,258] extends[259,266] name[267,274] ([274,275] void[275,279] num[280,281] )[281,282] {[283,284] }[284,285] name[287,294] .[294,295] name[295,298] ([298,299] string[299,314|300,313]="void accepted" )[314,315] ;[315,316] }[317,318] catch[319,324] ([325,326] name[326,331] )[331,332] {[333,334] name[336,343] .[343,344] name[344,347] ([347,348] string[348,354|349,353]="void" ,[354,355] name[356,361] .[361,362] name[362,366] )[366,367] ;[367,368] }[369,370] try[371,374] {[375,376] ([378,379] class[379,384] extends[385,392] name[393,400] ([400,401] [[401,402] void[402,406] num[407,408] ][408,409] [[409,410] num[410,411] ][411,412] )[412,413] {[414,415] }[415,416] )[416,417] ;[417,418] name[420,427] .[427,428] name[428,431] ([431,432] string[432,448|433,447]="array accepted" )[448,449] ;[449,450] }[451,452] catch[453,458] ([459,460] name[460,465] )[465,466] {[467,468] name[470,477] .[477,478] name[478,481] ([481,482] string[482,489|483,488]="array" ,[489,490] name[491,496] .[496,497] name[497,501] )[501,502] ;[502,503] }[504,505] try[506,509] {[510,511] ([513,514] class[514,519] extends[520,527] name[528,535] ([535,536] num[536,537] )[537,538] {[539,540] }[540,541] )[541,542] ;[542,543] name[545,552] .[552,553] name[553,556] ([556,557] string[557,574|558,573]="number accepted" )[574,575] ;[575,576] }[577,578] catch[579,584] ([585,586] name[586,591] )[591,592] {[593,594] name[596,603] .[603,604] name[604,607] ([607,608] string[608,616|609,615]="number" ,[616,617] name[618,623] .[623,624] name[624,628] )[628,629] ;[629,630] }[631,632] ([633,634] class[634,639] extends[640,647] name[648,655] ([655,656] null[656,660] )[660,661] {[662,663] }[663,664] )[664,665] ;[665,666] name[667,674] .[674,675] name[675,678] ([678,679] string[679,694|680,693]="null accepted" )[694,695] ;[695,696] try[697,700] {[701,702] ([704,705] class[705,710] extends[711,718] ([719,720] ([720,721] )[721,722] =>[723,725] {[726,727] }[727,728] )[728,729] ([729,730] )[730,731] {[732,733] }[733,734] )[734,735] ;[735,736] name[738,745] .[745,746] name[746,749] ([749,750] string[750,766|751,765]="empty accepted" )[766,767] ;[767,768] }[769,770] catch[771,776] ([777,778] name[778,783] )[783,784] {[785,786] name[788,795] .[795,796] name[796,799] ([799,800] string[800,807|801,806]="empty" ,[807,808] name[809,814] .[814,815] name[815,819] )[819,820] ;[820,821] }[822,823] end=824
```

## parses: tree

```
Program[0,824] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,17] name="identity"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,43]
      body: ReturnStatement[28,41]
        argument: Identifier[35,40] name="value"
  body[1]: FunctionDeclaration[44,96]
    id: Identifier[53,60] name="forward"
    params: Identifier[61,66] name="value"
    body: BlockStatement[68,96]
      body: ReturnStatement[71,94]
        argument: CallExpression[78,93]
          callee: Identifier[78,86] name="identity"
          arguments: Identifier[87,92] name="value"
  body[2]: TryStatement[97,237]
    block: BlockStatement[101,180]
      body[0]: ExpressionStatement[104,142]
        expression: ClassExpression[105,140]
          superClass: CallExpression[119,137]
            callee: Identifier[119,126] name="forward"
            arguments: Identifier[127,136] name="undefined"
          body: ClassBody[138,140]
      body[1]: ExpressionStatement[144,178]
        expression: CallExpression[144,177]
          callee: MemberExpression[144,155]
            object: Identifier[144,151] name="console"
            property: Identifier[152,155] name="log"
          arguments: Literal[156,176] value="undefined accepted" raw="\"undefined accepted\""
    handler: CatchClause[181,237]
      param: Identifier[188,193] name="error"
      body: BlockStatement[195,237]
        body: ExpressionStatement[198,235]
          expression: CallExpression[198,234]
            callee: MemberExpression[198,209]
              object: Identifier[198,205] name="console"
              property: Identifier[206,209] name="log"
            arguments[0]: Literal[210,221] value="undefined" raw="\"undefined\""
            arguments[1]: MemberExpression[223,233]
              object: Identifier[223,228] name="error"
              property: Identifier[229,233] name="name"
  body[3]: TryStatement[238,370]
    block: BlockStatement[242,318]
      body[0]: ClassDeclaration[245,285]
        id: Identifier[251,258] name="Invalid"
        superClass: CallExpression[267,282]
          callee: Identifier[267,274] name="forward"
          arguments: UnaryExpression[275,281] prefix operator="void"
            argument: Literal[280,281] value=0 raw="0"
        body: ClassBody[283,285]
      body[1]: ExpressionStatement[287,316]
        expression: CallExpression[287,315]
          callee: MemberExpression[287,298]
            object: Identifier[287,294] name="console"
            property: Identifier[295,298] name="log"
          arguments: Literal[299,314] value="void accepted" raw="\"void accepted\""
    handler: CatchClause[319,370]
      param: Identifier[326,331] name="error"
      body: BlockStatement[333,370]
        body: ExpressionStatement[336,368]
          expression: CallExpression[336,367]
            callee: MemberExpression[336,347]
              object: Identifier[336,343] name="console"
              property: Identifier[344,347] name="log"
            arguments[0]: Literal[348,354] value="void" raw="\"void\""
            arguments[1]: MemberExpression[356,366]
              object: Identifier[356,361] name="error"
              property: Identifier[362,366] name="name"
  body[4]: TryStatement[371,505]
    block: BlockStatement[375,452]
      body[0]: ExpressionStatement[378,418]
        expression: ClassExpression[379,416]
          superClass: CallExpression[393,413]
            callee: Identifier[393,400] name="forward"
            arguments: MemberExpression[401,412] computed
              object: ArrayExpression[401,409]
                elements: UnaryExpression[402,408] prefix operator="void"
                  argument: Literal[407,408] value=0 raw="0"
              property: Literal[410,411] value=0 raw="0"
          body: ClassBody[414,416]
      body[1]: ExpressionStatement[420,450]
        expression: CallExpression[420,449]
          callee: MemberExpression[420,431]
            object: Identifier[420,427] name="console"
            property: Identifier[428,431] name="log"
          arguments: Literal[432,448] value="array accepted" raw="\"array accepted\""
    handler: CatchClause[453,505]
      param: Identifier[460,465] name="error"
      body: BlockStatement[467,505]
        body: ExpressionStatement[470,503]
          expression: CallExpression[470,502]
            callee: MemberExpression[470,481]
              object: Identifier[470,477] name="console"
              property: Identifier[478,481] name="log"
            arguments[0]: Literal[482,489] value="array" raw="\"array\""
            arguments[1]: MemberExpression[491,501]
              object: Identifier[491,496] name="error"
              property: Identifier[497,501] name="name"
  body[5]: TryStatement[506,632]
    block: BlockStatement[510,578]
      body[0]: ExpressionStatement[513,543]
        expression: ClassExpression[514,541]
          superClass: CallExpression[528,538]
            callee: Identifier[528,535] name="forward"
            arguments: Literal[536,537] value=1 raw="1"
          body: ClassBody[539,541]
      body[1]: ExpressionStatement[545,576]
        expression: CallExpression[545,575]
          callee: MemberExpression[545,556]
            object: Identifier[545,552] name="console"
            property: Identifier[553,556] name="log"
          arguments: Literal[557,574] value="number accepted" raw="\"number accepted\""
    handler: CatchClause[579,632]
      param: Identifier[586,591] name="error"
      body: BlockStatement[593,632]
        body: ExpressionStatement[596,630]
          expression: CallExpression[596,629]
            callee: MemberExpression[596,607]
              object: Identifier[596,603] name="console"
              property: Identifier[604,607] name="log"
            arguments[0]: Literal[608,616] value="number" raw="\"number\""
            arguments[1]: MemberExpression[618,628]
              object: Identifier[618,623] name="error"
              property: Identifier[624,628] name="name"
  body[6]: ExpressionStatement[633,666]
    expression: ClassExpression[634,664]
      superClass: CallExpression[648,661]
        callee: Identifier[648,655] name="forward"
        arguments: Literal[656,660] raw="null"
      body: ClassBody[662,664]
  body[7]: ExpressionStatement[667,696]
    expression: CallExpression[667,695]
      callee: MemberExpression[667,678]
        object: Identifier[667,674] name="console"
        property: Identifier[675,678] name="log"
      arguments: Literal[679,694] value="null accepted" raw="\"null accepted\""
  body[8]: TryStatement[697,823]
    block: BlockStatement[701,770]
      body[0]: ExpressionStatement[704,736]
        expression: ClassExpression[705,734]
          superClass: CallExpression[719,731]
            callee: ArrowFunctionExpression[720,728]
              body: BlockStatement[726,728]
          body: ClassBody[732,734]
      body[1]: ExpressionStatement[738,768]
        expression: CallExpression[738,767]
          callee: MemberExpression[738,749]
            object: Identifier[738,745] name="console"
            property: Identifier[746,749] name="log"
          arguments: Literal[750,766] value="empty accepted" raw="\"empty accepted\""
    handler: CatchClause[771,823]
      param: Identifier[778,783] name="error"
      body: BlockStatement[785,823]
        body: ExpressionStatement[788,821]
          expression: CallExpression[788,820]
            callee: MemberExpression[788,799]
              object: Identifier[788,795] name="console"
              property: Identifier[796,799] name="log"
            arguments[0]: Literal[800,807] value="empty" raw="\"empty\""
            arguments[1]: MemberExpression[809,819]
              object: Identifier[809,814] name="error"
              property: Identifier[815,819] name="name"
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
function forward(value) {
  return identity(value);
}
try {
  (class extends(forward(undefined)){});
  console.log("undefined accepted");
} catch (error) {
  console.log("undefined", error.name);
}
try {
  class Invalid extends(forward(void 0)){}
  console.log("void accepted");
} catch (error) {
  console.log("void", error.name);
}
try {
  (class extends(forward([void 0][0])){});
  console.log("array accepted");
} catch (error) {
  console.log("array", error.name);
}
try {
  (class extends(forward(1)){});
  console.log("number accepted");
} catch (error) {
  console.log("number", error.name);
}
(class extends(forward(null)){});
console.log("null accepted");
try {
  (class extends((() => {})()){});
  console.log("empty accepted");
} catch (error) {
  console.log("empty", error.name);
}
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}function forward(value){return identity(value)}try{(class extends(forward(undefined)){});console.log("undefined accepted")}catch(error){console.log("undefined",error.name)}try{class Invalid extends(forward(void 0)){}console.log("void accepted")}catch(error){console.log("void",error.name)}try{(class extends(forward([void 0][0])){});console.log("array accepted")}catch(error){console.log("array",error.name)}try{(class extends(forward(1)){});console.log("number accepted")}catch(error){console.log("number",error.name)}(class extends(forward(null)){});console.log("null accepted");try{(class extends((()=>{})()){});console.log("empty accepted")}catch(error){console.log("empty",error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
try{(class extends undefined{}),console.log("undefined accepted")}catch(error){console.log("undefined",error.name)}try{console.log("void accepted")}catch(error){console.log("void",error.name)}try{(class extends(void 0){}),console.log("array accepted")}catch(error){console.log("array",error.name)}try{(class extends(1){}),console.log("number accepted")}catch(error){console.log("number",error.name)}console.log("null accepted");try{(class extends(void 0){}),console.log("empty accepted")}catch(error){console.log("empty",error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
try{(class extends undefined{}),console.log("undefined accepted")}catch(error){console.log("undefined",error.name)}try{console.log("void accepted")}catch(error){console.log("void",error.name)}try{(class extends(void 0){}),console.log("array accepted")}catch(error){console.log("array",error.name)}try{(class extends(1){}),console.log("number accepted")}catch(error){console.log("number",error.name)}console.log("null accepted");try{(class extends(void 0){}),console.log("empty accepted")}catch(error){console.log("empty",error.name)}
```

## prints {"mode":"copy"}: code

```
function identity(value) {
	return value;
}
function forward(value) {
	return identity(value);
}
try {
	(class extends forward(undefined) {});
	console.log("undefined accepted");
} catch (error) {
	console.log("undefined", error.name);
}
try {
	class Invalid extends forward(void 0) {}
	console.log("void accepted");
} catch (error) {
	console.log("void", error.name);
}
try {
	(class extends forward([void 0][0]) {});
	console.log("array accepted");
} catch (error) {
	console.log("array", error.name);
}
try {
	(class extends forward(1) {});
	console.log("number accepted");
} catch (error) {
	console.log("number", error.name);
}
(class extends forward(null) {});
console.log("null accepted");
try {
	(class extends (() => {})() {});
	console.log("empty accepted");
} catch (error) {
	console.log("empty", error.name);
}

```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
try{(class extends undefined{}),console.log("undefined accepted")}catch(error){console.log("undefined",error.name)}try{class Invalid extends(void 0){}console.log("void accepted")}catch(error){console.log("void",error.name)}try{(class extends(void 0){}),console.log("array accepted")}catch(error){console.log("array",error.name)}try{(class extends(1){}),console.log("number accepted")}catch(error){console.log("number",error.name)}console.log("null accepted");try{(class extends(void 0){}),console.log("empty accepted")}catch(error){console.log("empty",error.name)}
```
