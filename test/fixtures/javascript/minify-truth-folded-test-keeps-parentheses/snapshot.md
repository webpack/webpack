## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] ,[18,19] name[20,21] ,[21,22] name[23,24] )[24,25] {[26,27] if[29,31] ([32,33] !/~[33,34] name[34,35] )[35,36] return[37,43] ;[43,44] if[46,48] ([49,50] ([50,51] name[51,52] ||[53,55] name[56,57] )[57,58] &&[59,61] true[62,66] )[66,67] return[68,74] string[75,84|76,83]="guarded" ;[84,85] }[86,87] function[88,96] name[97,104] ([104,105] name[105,106] ,[106,107] name[108,109] ,[109,110] name[111,112] )[112,113] {[114,115] if[117,119] ([120,121] !/~[121,122] name[122,123] )[123,124] return[125,131] ;[131,132] if[134,136] ([137,138] ([138,139] name[139,140] ??[141,143] name[144,145] )[145,146] &&[147,149] true[150,154] )[154,155] return[156,162] string[163,172|164,171]="nullish" ;[172,173] }[174,175] function[176,184] name[185,193] ([193,194] name[194,195] ,[195,196] name[197,198] ,[198,199] name[200,201] )[201,202] {[203,204] if[206,208] ([209,210] !/~[210,211] name[211,212] )[212,213] return[214,220] ;[220,221] if[223,225] ([226,227] ([227,228] name[228,229] ==/!=/===/!==[230,232] name[233,234] ||[235,237] name[238,239] )[239,240] &&[241,243] num[244,245] )[245,246] return[247,253] string[254,264|255,263]="compared" ;[264,265] }[266,267] function[268,276] name[277,283] ([283,284] name[284,285] ,[285,286] name[287,288] ,[288,289] name[290,291] )[291,292] {[293,294] if[296,298] ([299,300] name[300,301] )[301,302] {[303,304] if[307,309] ([310,311] ([311,312] name[312,313] ||[314,316] name[317,318] )[318,319] &&[320,322] !/~[323,324] num[324,325] )[325,326] return[327,333] string[334,342|335,341]="nested" ;[342,343] }[345,346] }[347,348] function[349,357] name[358,365] ([365,366] name[366,367] ,[367,368] name[369,370] ,[370,371] name[372,373] )[373,374] {[375,376] return[378,384] name[385,386] &&[387,389] ([390,391] ([391,392] name[392,393] ||[394,396] name[397,398] )[398,399] ||[400,402] false[403,408] )[408,409] ?[410,411] num[412,413] :[414,415] num[416,417] ;[417,418] }[419,420] function[421,429] name[430,437] ([437,438] name[438,439] ,[439,440] name[441,442] ,[442,443] name[444,445] )[445,446] {[447,448] return[450,456] !/~[457,458] ([458,459] !/~[459,460] ([460,461] name[461,462] ||[463,465] name[466,467] )[467,468] &&[469,471] true[472,476] )[476,477] ;[477,478] }[479,480] const[481,486] name[487,493] =[494,495] [[496,497] num[497,498] ,[498,499] num[500,501] ,[501,502] null[503,507] ][507,508] ;[508,509] const[510,515] name[516,523] =[524,525] [[526,527] ][527,528] ;[528,529] for[530,533] ([534,535] const[535,540] name[541,542] name[543,545] name[546,552] )[552,553] {[554,555] for[557,560] ([561,562] const[562,567] name[568,569] name[570,572] name[573,579] )[579,580] {[581,582] for[585,588] ([589,590] const[590,595] name[596,597] name[598,600] name[601,607] )[607,608] {[609,610] name[614,621] .[621,622] name[622,626] ([626,627] name[632,639] ([639,640] name[640,641] ,[641,642] name[643,644] ,[644,645] name[646,647] )[647,648] ,[648,649] name[654,661] ([661,662] name[662,663] ,[663,664] name[665,666] ,[666,667] name[668,669] )[669,670] ,[670,671] name[676,684] ([684,685] name[685,686] ,[686,687] name[688,689] ,[689,690] name[691,692] )[692,693] ,[693,694] name[699,705] ([705,706] name[706,707] ,[707,708] name[709,710] ,[710,711] name[712,713] )[713,714] ,[714,715] name[720,727] ([727,728] name[728,729] ,[729,730] name[731,732] ,[732,733] name[734,735] )[735,736] ,[736,737] name[742,749] ([749,750] name[750,751] ,[751,752] name[753,754] ,[754,755] name[756,757] )[757,758] )[762,763] ;[763,764] }[767,768] }[770,771] }[772,773] name[774,781] .[781,782] name[782,785] ([785,786] name[786,793] .[793,794] name[794,798] ([798,799] )[799,800] )[800,801] ;[801,802] end=803
```

## parses: tree

```
Program[0,803] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,16] name="guarded"
    params[0]: Identifier[17,18] name="a"
    params[1]: Identifier[20,21] name="b"
    params[2]: Identifier[23,24] name="c"
    body: BlockStatement[26,87]
      body[0]: IfStatement[29,44]
        test: UnaryExpression[33,35] prefix operator="!"
          argument: Identifier[34,35] name="a"
        consequent: ReturnStatement[37,44]
      body[1]: IfStatement[46,85]
        test: LogicalExpression[50,66] operator="&&"
          left: LogicalExpression[51,57] operator="||"
            left: Identifier[51,52] name="b"
            right: Identifier[56,57] name="c"
          right: Literal[62,66] value=true raw="true"
        consequent: ReturnStatement[68,85]
          argument: Literal[75,84] value="guarded" raw="\"guarded\""
  body[1]: FunctionDeclaration[88,175]
    id: Identifier[97,104] name="nullish"
    params[0]: Identifier[105,106] name="a"
    params[1]: Identifier[108,109] name="b"
    params[2]: Identifier[111,112] name="c"
    body: BlockStatement[114,175]
      body[0]: IfStatement[117,132]
        test: UnaryExpression[121,123] prefix operator="!"
          argument: Identifier[122,123] name="a"
        consequent: ReturnStatement[125,132]
      body[1]: IfStatement[134,173]
        test: LogicalExpression[138,154] operator="&&"
          left: LogicalExpression[139,145] operator="??"
            left: Identifier[139,140] name="b"
            right: Identifier[144,145] name="c"
          right: Literal[150,154] value=true raw="true"
        consequent: ReturnStatement[156,173]
          argument: Literal[163,172] value="nullish" raw="\"nullish\""
  body[2]: FunctionDeclaration[176,267]
    id: Identifier[185,193] name="compared"
    params[0]: Identifier[194,195] name="a"
    params[1]: Identifier[197,198] name="b"
    params[2]: Identifier[200,201] name="c"
    body: BlockStatement[203,267]
      body[0]: IfStatement[206,221]
        test: UnaryExpression[210,212] prefix operator="!"
          argument: Identifier[211,212] name="a"
        consequent: ReturnStatement[214,221]
      body[1]: IfStatement[223,265]
        test: LogicalExpression[227,245] operator="&&"
          left: LogicalExpression[228,239] operator="||"
            left: BinaryExpression[228,234] operator="=="
              left: Identifier[228,229] name="b"
              right: Identifier[233,234] name="c"
            right: Identifier[238,239] name="c"
          right: Literal[244,245] value=1 raw="1"
        consequent: ReturnStatement[247,265]
          argument: Literal[254,264] value="compared" raw="\"compared\""
  body[3]: FunctionDeclaration[268,348]
    id: Identifier[277,283] name="nested"
    params[0]: Identifier[284,285] name="a"
    params[1]: Identifier[287,288] name="b"
    params[2]: Identifier[290,291] name="c"
    body: BlockStatement[293,348]
      body: IfStatement[296,346]
        test: Identifier[300,301] name="a"
        consequent: BlockStatement[303,346]
          body: IfStatement[307,343]
            test: LogicalExpression[311,325] operator="&&"
              left: LogicalExpression[312,318] operator="||"
                left: Identifier[312,313] name="b"
                right: Identifier[317,318] name="c"
              right: UnaryExpression[323,325] prefix operator="!"
                argument: Literal[324,325] value=0 raw="0"
            consequent: ReturnStatement[327,343]
              argument: Literal[334,342] value="nested" raw="\"nested\""
  body[4]: FunctionDeclaration[349,420]
    id: Identifier[358,365] name="operand"
    params[0]: Identifier[366,367] name="a"
    params[1]: Identifier[369,370] name="b"
    params[2]: Identifier[372,373] name="c"
    body: BlockStatement[375,420]
      body: ReturnStatement[378,418]
        argument: ConditionalExpression[385,417]
          test: LogicalExpression[385,409] operator="&&"
            left: Identifier[385,386] name="a"
            right: LogicalExpression[391,408] operator="||"
              left: LogicalExpression[392,398] operator="||"
                left: Identifier[392,393] name="b"
                right: Identifier[397,398] name="c"
              right: Literal[403,408] value=false raw="false"
          consequent: Literal[412,413] value=1 raw="1"
          alternate: Literal[416,417] value=2 raw="2"
  body[5]: FunctionDeclaration[421,480]
    id: Identifier[430,437] name="negated"
    params[0]: Identifier[438,439] name="a"
    params[1]: Identifier[441,442] name="b"
    params[2]: Identifier[444,445] name="c"
    body: BlockStatement[447,480]
      body: ReturnStatement[450,478]
        argument: UnaryExpression[457,477] prefix operator="!"
          argument: LogicalExpression[459,476] operator="&&"
            left: UnaryExpression[459,468] prefix operator="!"
              argument: LogicalExpression[461,467] operator="||"
                left: Identifier[461,462] name="b"
                right: Identifier[466,467] name="c"
            right: Literal[472,476] value=true raw="true"
  body[6]: VariableDeclaration[481,509] kind="const"
    declarations: VariableDeclarator[487,508]
      id: Identifier[487,493] name="values"
      init: ArrayExpression[496,508]
        elements[0]: Literal[497,498] value=0 raw="0"
        elements[1]: Literal[500,501] value=1 raw="1"
        elements[2]: Literal[503,507] raw="null"
  body[7]: VariableDeclaration[510,529] kind="const"
    declarations: VariableDeclarator[516,528]
      id: Identifier[516,523] name="results"
      init: ArrayExpression[526,528]
  body[8]: ForOfStatement[530,773]
    left: VariableDeclaration[535,542] kind="const"
      declarations: VariableDeclarator[541,542]
        id: Identifier[541,542] name="a"
    right: Identifier[546,552] name="values"
    body: BlockStatement[554,773]
      body: ForOfStatement[557,771]
        left: VariableDeclaration[562,569] kind="const"
          declarations: VariableDeclarator[568,569]
            id: Identifier[568,569] name="b"
        right: Identifier[573,579] name="values"
        body: BlockStatement[581,771]
          body: ForOfStatement[585,768]
            left: VariableDeclaration[590,597] kind="const"
              declarations: VariableDeclarator[596,597]
                id: Identifier[596,597] name="c"
            right: Identifier[601,607] name="values"
            body: BlockStatement[609,768]
              body: ExpressionStatement[614,764]
                expression: CallExpression[614,763]
                  callee: MemberExpression[614,626]
                    object: Identifier[614,621] name="results"
                    property: Identifier[622,626] name="push"
                  arguments[0]: CallExpression[632,648]
                    callee: Identifier[632,639] name="guarded"
                    arguments[0]: Identifier[640,641] name="a"
                    arguments[1]: Identifier[643,644] name="b"
                    arguments[2]: Identifier[646,647] name="c"
                  arguments[1]: CallExpression[654,670]
                    callee: Identifier[654,661] name="nullish"
                    arguments[0]: Identifier[662,663] name="a"
                    arguments[1]: Identifier[665,666] name="b"
                    arguments[2]: Identifier[668,669] name="c"
                  arguments[2]: CallExpression[676,693]
                    callee: Identifier[676,684] name="compared"
                    arguments[0]: Identifier[685,686] name="a"
                    arguments[1]: Identifier[688,689] name="b"
                    arguments[2]: Identifier[691,692] name="c"
                  arguments[3]: CallExpression[699,714]
                    callee: Identifier[699,705] name="nested"
                    arguments[0]: Identifier[706,707] name="a"
                    arguments[1]: Identifier[709,710] name="b"
                    arguments[2]: Identifier[712,713] name="c"
                  arguments[4]: CallExpression[720,736]
                    callee: Identifier[720,727] name="operand"
                    arguments[0]: Identifier[728,729] name="a"
                    arguments[1]: Identifier[731,732] name="b"
                    arguments[2]: Identifier[734,735] name="c"
                  arguments[5]: CallExpression[742,758]
                    callee: Identifier[742,749] name="negated"
                    arguments[0]: Identifier[750,751] name="a"
                    arguments[1]: Identifier[753,754] name="b"
                    arguments[2]: Identifier[756,757] name="c"
  body[9]: ExpressionStatement[774,802]
    expression: CallExpression[774,801]
      callee: MemberExpression[774,785]
        object: Identifier[774,781] name="console"
        property: Identifier[782,785] name="log"
      arguments: CallExpression[786,800]
        callee: MemberExpression[786,798]
          object: Identifier[786,793] name="results"
          property: Identifier[794,798] name="join"
```

## prints {"mode":"beautify"}: code

```
function guarded(a, b, c) {
  if (!a) return;
  if ((b || c) && true) return "guarded";
}
function nullish(a, b, c) {
  if (!a) return;
  if ((b ?? c) && true) return "nullish";
}
function compared(a, b, c) {
  if (!a) return;
  if ((b == c || c) && 1) return "compared";
}
function nested(a, b, c) {
  if (a) {
    if ((b || c) && !0) return "nested";
  }
}
function operand(a, b, c) {
  return a && (b || c || false) ? 1 : 2;
}
function negated(a, b, c) {
  return !(!(b || c) && true);
}
const values = [0, 1, null];
const results = [];
for (const a of values) {
  for (const b of values) {
    for (const c of values) {
      results.push(
        guarded(a, b, c),
        nullish(a, b, c),
        compared(a, b, c),
        nested(a, b, c),
        operand(a, b, c),
        negated(a, b, c)
      );
    }
  }
}
console.log(results.join());
```

## prints {"mode":"minify"}: code

```
function guarded(a,b,c){if(!a)return;if((b||c)&&true)return"guarded"}function nullish(a,b,c){if(!a)return;if((b??c)&&true)return"nullish"}function compared(a,b,c){if(!a)return;if((b==c||c)&&1)return"compared"}function nested(a,b,c){if(a){if((b||c)&&!0)return"nested"}}function operand(a,b,c){return a&&(b||c||false)?1:2}function negated(a,b,c){return!(!(b||c)&&true)}const values=[0,1,null];const results=[];for(const a of values){for(const b of values){for(const c of values){results.push(guarded(a,b,c),nullish(a,b,c),compared(a,b,c),nested(a,b,c),operand(a,b,c),negated(a,b,c))}}}console.log(results.join());
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function guarded(a,b,c){if(a&&(b||c))return`guarded`}function nullish(a,b,c){if(a&&(b??c))return`nullish`}function compared(a,b,c){if(a&&(b==c||c))return`compared`}function nested(a,b,c){if(a&&(b||c))return`nested`}function operand(a,b,c){return a&&(b||c)?1:2}function negated(a,b,c){return!(!b&&!c)}const values=[0,1,null],results=[];for(let a of values)for(let b of values)for(let c of values)results.push(guarded(a,b,c),nullish(a,b,c),compared(a,b,c),nested(a,b,c),operand(a,b,c),negated(a,b,c));console.log(results.join());
```

## prints {"mode":"minify","compress":{"passes":2},"ecma":2020,"mangle":true}: code

```
function guarded(e,n,c){if(e&&(n||c))return`guarded`}function nullish(e,n,c){if(e&&(n??c))return`nullish`}function compared(e,n,c){if(e&&(n==c||c))return`compared`}function nested(e,n,c){if(e&&(n||c))return`nested`}function operand(e,n,c){return e&&(n||c)?1:2}function negated(e,n,c){return!(!n&&!c)}const values=[0,1,null],results=[];for(let e of values)for(let n of values)for(let c of values)results.push(guarded(e,n,c),nullish(e,n,c),compared(e,n,c),nested(e,n,c),operand(e,n,c),negated(e,n,c));console.log(results.join());
```

## prints {"mode":"copy"}: code

```
function guarded(a, b, c) {
	if (!a) return;
	if ((b || c) && true) return "guarded";
}
function nullish(a, b, c) {
	if (!a) return;
	if ((b ?? c) && true) return "nullish";
}
function compared(a, b, c) {
	if (!a) return;
	if ((b == c || c) && 1) return "compared";
}
function nested(a, b, c) {
	if (a) {
		if ((b || c) && !0) return "nested";
	}
}
function operand(a, b, c) {
	return a && ((b || c) || false) ? 1 : 2;
}
function negated(a, b, c) {
	return !(!(b || c) && true);
}
const values = [0, 1, null];
const results = [];
for (const a of values) {
	for (const b of values) {
		for (const c of values) {
			results.push(
				guarded(a, b, c),
				nullish(a, b, c),
				compared(a, b, c),
				nested(a, b, c),
				operand(a, b, c),
				negated(a, b, c)
			);
		}
	}
}
console.log(results.join());

```
