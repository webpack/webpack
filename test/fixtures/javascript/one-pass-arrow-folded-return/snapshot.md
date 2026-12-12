## tokenizes: tokens

```
comment[0,79|2,79|0,2]// const[80,85] name[86,89] =[90,91] string[92,98|93,97]="PASS" ;[98,99] var[100,103] name[104,107] =[108,109] ([110,111] )[111,112] =>[113,115] {[116,117] if[119,121] ([122,123] name[123,126] )[126,127] return[128,134] name[135,138] ;[138,139] }[140,141] ;[141,142] {[143,144] name[146,149] name[150,153] =[154,155] name[156,159] ([159,160] )[160,161] ;[161,162] name[164,171] .[171,172] name[172,175] ([175,176] name[176,179] )[179,180] ;[180,181] }[182,183] var[184,187] name[188,194] =[195,196] ([197,198] )[198,199] =>[200,202] {[203,204] if[206,208] ([209,210] num[210,211] )[211,212] {[213,214] return[217,223] {[224,225] name[226,227] :[227,228] num[229,230] }[231,232] ;[232,233] }[235,236] }[237,238] ;[238,239] name[240,247] .[247,248] name[248,251] ([251,252] name[252,258] ([258,259] )[259,260] .[260,261] name[261,262] )[262,263] ;[263,264] var[265,268] name[269,275] =[276,277] ([278,279] )[279,280] =>[281,283] {[284,285] if[287,289] ([290,291] string[291,294|292,293]="a" )[294,295] return[296,302] {[303,304] }[304,305] .[305,306] name[306,307] ;[307,308] }[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,330] ([330,331] )[331,332] )[332,333] ;[333,334] var[335,338] name[339,345] =[346,347] ([348,349] )[349,350] =>[351,353] {[354,355] if[357,359] ([360,361] !/~[361,362] num[362,363] )[363,364] return[365,371] num[372,373] ,[373,374] num[375,376] ;[376,377] }[378,379] ;[379,380] name[381,388] .[388,389] name[389,392] ([392,393] name[393,399] ([399,400] )[400,401] )[401,402] ;[402,403] var[404,407] name[408,414] =[415,416] name[417,418] =>[419,421] {[422,423] if[425,427] ([428,429] num[429,430] )[430,431] return[432,438] name[439,440] in[441,443] {[444,445] name[446,447] :[447,448] num[449,450] }[451,452] ;[452,453] }[454,455] ;[455,456] name[457,464] .[464,465] name[465,468] ([468,469] name[469,475] ([475,476] string[476,479|477,478]="a" )[479,480] )[480,481] ;[481,482] for[483,486] ([487,488] var[490,493] name[494,500] =[501,502] ([503,504] )[504,505] =>[506,508] {[509,510] if[514,516] ([517,518] num[518,519] )[519,520] return[521,527] string[528,531|529,530]="a" in[532,534] {[535,536] name[537,538] :[538,539] num[540,541] }[542,543] ;[543,544] }[547,548] ,[548,549] name[552,553] =[554,555] num[556,557] ;[557,558] name[560,561] </>/<=/>=[562,563] num[564,565] ;[565,566] name[568,569] ++/--[569,571] )[572,573] name[575,582] .[582,583] name[583,586] ([586,587] name[587,593] ([593,594] )[594,595] )[595,596] ;[596,597] var[598,601] name[602,608] =[609,610] ([611,612] )[612,613] =>[614,616] {[617,618] if[620,622] ([623,624] num[624,625] )[625,626] return[627,633] void[634,638] num[639,640] ;[640,641] }[642,643] ;[643,644] name[645,652] .[652,653] name[653,656] ([656,657] name[657,663] ([663,664] )[664,665] )[665,666] ;[666,667] var[668,671] name[672,676] =[677,678] name[679,680] =>[681,683] {[684,685] if[687,689] ([690,691] name[691,692] )[692,693] return[694,700] num[701,702] ;[702,703] }[704,705] ;[705,706] name[707,714] .[714,715] name[715,718] ([718,719] name[719,723] ([723,724] num[724,725] )[725,726] ,[726,727] name[728,732] ([732,733] num[733,734] )[734,735] )[735,736] ;[736,737] end=738
```

## parses: tree

```
Program[0,738] sourceType="module"
  body[0]: VariableDeclaration[80,99] kind="const"
    declarations: VariableDeclarator[86,98]
      id: Identifier[86,89] name="one"
      init: Literal[92,98] value="PASS" raw="\"PASS\""
  body[1]: VariableDeclaration[100,142] kind="var"
    declarations: VariableDeclarator[104,141]
      id: Identifier[104,107] name="get"
      init: ArrowFunctionExpression[110,141]
        body: BlockStatement[116,141]
          body: IfStatement[119,139]
            test: Identifier[123,126] name="one"
            consequent: ReturnStatement[128,139]
              argument: Identifier[135,138] name="one"
  body[2]: BlockStatement[143,183]
    body[0]: VariableDeclaration[146,162] kind="let"
      declarations: VariableDeclarator[150,161]
        id: Identifier[150,153] name="one"
        init: CallExpression[156,161]
          callee: Identifier[156,159] name="get"
    body[1]: ExpressionStatement[164,181]
      expression: CallExpression[164,180]
        callee: MemberExpression[164,175]
          object: Identifier[164,171] name="console"
          property: Identifier[172,175] name="log"
        arguments: Identifier[176,179] name="one"
  body[3]: VariableDeclaration[184,239] kind="var"
    declarations: VariableDeclarator[188,238]
      id: Identifier[188,194] name="object"
      init: ArrowFunctionExpression[197,238]
        body: BlockStatement[203,238]
          body: IfStatement[206,236]
            test: Literal[210,211] value=1 raw="1"
            consequent: BlockStatement[213,236]
              body: ReturnStatement[217,233]
                argument: ObjectExpression[224,232]
                  properties: Property[226,230] kind="init"
                    key: Identifier[226,227] name="a"
                    value: Literal[229,230] value=1 raw="1"
  body[4]: ExpressionStatement[240,264]
    expression: CallExpression[240,263]
      callee: MemberExpression[240,251]
        object: Identifier[240,247] name="console"
        property: Identifier[248,251] name="log"
      arguments: MemberExpression[252,262]
        object: CallExpression[252,260]
          callee: Identifier[252,258] name="object"
        property: Identifier[261,262] name="a"
  body[5]: VariableDeclaration[265,311] kind="var"
    declarations: VariableDeclarator[269,310]
      id: Identifier[269,275] name="member"
      init: ArrowFunctionExpression[278,310]
        body: BlockStatement[284,310]
          body: IfStatement[287,308]
            test: Literal[291,294] value="a" raw="\"a\""
            consequent: ReturnStatement[296,308]
              argument: MemberExpression[303,307]
                object: ObjectExpression[303,305]
                property: Identifier[306,307] name="a"
  body[6]: ExpressionStatement[312,334]
    expression: CallExpression[312,333]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: CallExpression[324,332]
        callee: Identifier[324,330] name="member"
  body[7]: VariableDeclaration[335,380] kind="var"
    declarations: VariableDeclarator[339,379]
      id: Identifier[339,345] name="listed"
      init: ArrowFunctionExpression[348,379]
        body: BlockStatement[354,379]
          body: IfStatement[357,377]
            test: UnaryExpression[361,363] prefix operator="!"
              argument: Literal[362,363] value=0 raw="0"
            consequent: ReturnStatement[365,377]
              argument: SequenceExpression[372,376]
                expressions[0]: Literal[372,373] value=1 raw="1"
                expressions[1]: Literal[375,376] value=2 raw="2"
  body[8]: ExpressionStatement[381,403]
    expression: CallExpression[381,402]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments: CallExpression[393,401]
        callee: Identifier[393,399] name="listed"
  body[9]: VariableDeclaration[404,456] kind="var"
    declarations: VariableDeclarator[408,455]
      id: Identifier[408,414] name="tested"
      init: ArrowFunctionExpression[417,455]
        params: Identifier[417,418] name="x"
        body: BlockStatement[422,455]
          body: IfStatement[425,453]
            test: Literal[429,430] value=1 raw="1"
            consequent: ReturnStatement[432,453]
              argument: BinaryExpression[439,452] operator="in"
                left: Identifier[439,440] name="x"
                right: ObjectExpression[444,452]
                  properties: Property[446,450] kind="init"
                    key: Identifier[446,447] name="a"
                    value: Literal[449,450] value=1 raw="1"
  body[10]: ExpressionStatement[457,482]
    expression: CallExpression[457,481]
      callee: MemberExpression[457,468]
        object: Identifier[457,464] name="console"
        property: Identifier[465,468] name="log"
      arguments: CallExpression[469,480]
        callee: Identifier[469,475] name="tested"
        arguments: Literal[476,479] value="a" raw="\"a\""
  body[11]: ForStatement[483,597]
    init: VariableDeclaration[490,557] kind="var"
      declarations[0]: VariableDeclarator[494,548]
        id: Identifier[494,500] name="looped"
        init: ArrowFunctionExpression[503,548]
          body: BlockStatement[509,548]
            body: IfStatement[514,544]
              test: Literal[518,519] value=1 raw="1"
              consequent: ReturnStatement[521,544]
                argument: BinaryExpression[528,543] operator="in"
                  left: Literal[528,531] value="a" raw="\"a\""
                  right: ObjectExpression[535,543]
                    properties: Property[537,541] kind="init"
                      key: Identifier[537,538] name="a"
                      value: Literal[540,541] value=1 raw="1"
      declarations[1]: VariableDeclarator[552,557]
        id: Identifier[552,553] name="i"
        init: Literal[556,557] value=0 raw="0"
    test: BinaryExpression[560,565] operator="<"
      left: Identifier[560,561] name="i"
      right: Literal[564,565] value=1 raw="1"
    update: UpdateExpression[568,571] operator="++"
      argument: Identifier[568,569] name="i"
    body: ExpressionStatement[575,597]
      expression: CallExpression[575,596]
        callee: MemberExpression[575,586]
          object: Identifier[575,582] name="console"
          property: Identifier[583,586] name="log"
        arguments: CallExpression[587,595]
          callee: Identifier[587,593] name="looped"
  body[12]: VariableDeclaration[598,644] kind="var"
    declarations: VariableDeclarator[602,643]
      id: Identifier[602,608] name="voided"
      init: ArrowFunctionExpression[611,643]
        body: BlockStatement[617,643]
          body: IfStatement[620,641]
            test: Literal[624,625] value=1 raw="1"
            consequent: ReturnStatement[627,641]
              argument: UnaryExpression[634,640] prefix operator="void"
                argument: Literal[639,640] value=0 raw="0"
  body[13]: ExpressionStatement[645,667]
    expression: CallExpression[645,666]
      callee: MemberExpression[645,656]
        object: Identifier[645,652] name="console"
        property: Identifier[653,656] name="log"
      arguments: CallExpression[657,665]
        callee: Identifier[657,663] name="voided"
  body[14]: VariableDeclaration[668,706] kind="var"
    declarations: VariableDeclarator[672,705]
      id: Identifier[672,676] name="kept"
      init: ArrowFunctionExpression[679,705]
        params: Identifier[679,680] name="x"
        body: BlockStatement[684,705]
          body: IfStatement[687,703]
            test: Identifier[691,692] name="x"
            consequent: ReturnStatement[694,703]
              argument: Literal[701,702] value=2 raw="2"
  body[15]: ExpressionStatement[707,737]
    expression: CallExpression[707,736]
      callee: MemberExpression[707,718]
        object: Identifier[707,714] name="console"
        property: Identifier[715,718] name="log"
      arguments[0]: CallExpression[719,726]
        callee: Identifier[719,723] name="kept"
        arguments: Literal[724,725] value=0 raw="0"
      arguments[1]: CallExpression[728,735]
        callee: Identifier[728,732] name="kept"
        arguments: Literal[733,734] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const one = "PASS";
var get =
  () => {
    if (one) return one;
  };
{
  let one = get();
  console.log(one);
}
var object =
  () => {
    if (1) {
      return { a: 1 };
    }
  };
console.log(object().a);
var member =
  () => {
    if ("a") return {}.a;
  };
console.log(member());
var listed =
  () => {
    if (!0) return 1, 2;
  };
console.log(listed());
var tested =
  x => {
    if (1) return x in { a: 1 };
  };
console.log(tested("a"));
for (
  var looped =
    (
      () => {
        if (1) return "a" in { a: 1 };
      }
    ),
  i = 0; i < 1; i++
) console.log(looped());
var voided =
  () => {
    if (1) return void 0;
  };
console.log(voided());
var kept =
  x => {
    if (x) return 2;
  };
console.log(kept(0), kept(1));
```

## prints {"mode":"minify"}: code

```
const one="PASS";var get=()=>{if(one)return one};{let one=get();console.log(one)}var object=()=>{if(1){return{a:1}}};console.log(object().a);var member=()=>{if("a")return{}.a};console.log(member());var listed=()=>{if(!0)return 1,2};console.log(listed());var tested=x=>{if(1)return x in{a:1}};console.log(tested("a"));for(var looped=(()=>{if(1)return"a"in{a:1}}),i=0;i<1;i++)console.log(looped());var voided=()=>{if(1)return void 0};console.log(voided());var kept=x=>{if(x)return 2};console.log(kept(0),kept(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var get=()=>"PASS";{let one=get();console.log(one)}console.log({a:1}.a),console.log({}.a),console.log(2),console.log("a"in{a:1});for(var looped=(()=>"a"in{a:1}),i=0;i<1;i++)console.log(looped());console.log(void 0);var kept=x=>{if(x)return 2};console.log(kept(0),kept(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const one="PASS";var get=()=>one;{let one=get();console.log(one)}var object=()=>({a:1});console.log(object().a);var member=()=>({}.a);console.log(member());var listed=()=>2;console.log(listed());var tested=x=>x in{a:1};console.log(tested("a"));for(var looped=(()=>"a"in{a:1}),i=0;i<1;i++)console.log(looped());var voided=()=>{};console.log(voided());var kept=x=>{if(x)return 2};console.log(kept(0),kept(1));
```

## prints {"mode":"copy"}: code

```
// An arrow whose one `if` prints as the `return` it guards returns that value.
const one = "PASS";
var get = () => {
	if (one) return one;
};
{
	let one = get();
	console.log(one);
}
var object = () => {
	if (1) {
		return { a: 1 };
	}
};
console.log(object().a);
var member = () => {
	if ("a") return {}.a;
};
console.log(member());
var listed = () => {
	if (!0) return 1, 2;
};
console.log(listed());
var tested = x => {
	if (1) return x in { a: 1 };
};
console.log(tested("a"));
for (
	var looped = () => {
			if (1) return "a" in { a: 1 };
		},
		i = 0;
	i < 1;
	i++
)
	console.log(looped());
var voided = () => {
	if (1) return void 0;
};
console.log(voided());
var kept = x => {
	if (x) return 2;
};
console.log(kept(0), kept(1));

```
