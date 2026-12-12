## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] if[24,26] ([27,28] !/~[28,29] ([29,30] name[30,31] =[32,33] name[34,39] .[39,40] name[40,46] )[46,47] )[47,48] return[49,55] ;[55,56] var[58,61] name[62,63] ,[63,64] name[67,68] =[69,70] num[71,72] ,[72,73] name[76,77] =[78,79] name[80,85] [[85,86] num[86,87] ][87,88] ,[88,89] name[92,93] ;[93,94] while[96,101] ([102,103] ++/--[103,105] name[105,106] </>/<=/>=[107,108] name[109,110] )[110,111] {[112,113] name[116,117] .[117,118] name[118,119] =[120,121] name[122,123] =[124,125] name[126,131] [[131,132] name[132,133] ][133,134] ;[134,135] name[138,139] .[139,140] name[140,141] =[142,143] name[144,145] ;[145,146] name[149,150] =[151,152] name[153,154] ;[154,155] }[157,158] name[160,161] .[161,162] name[162,163] =[164,165] name[166,167] =[168,169] name[170,175] [[175,176] num[176,177] ][177,178] ;[178,179] name[181,182] .[182,183] name[183,184] =[185,186] name[187,188] ;[188,189] }[190,191] function[192,200] name[201,206] ([206,207] name[207,208] )[208,209] {[210,211] if[213,215] ([216,217] !/~[217,218] ([218,219] name[219,220] ?[221,222] name[223,224] .[224,225] name[225,226] :[227,228] name[229,230] )[230,231] )[231,232] return[233,239] ;[239,240] name[242,243] ([243,244] )[244,245] ;[245,246] name[248,249] ([249,250] )[250,251] ;[251,252] }[253,254] for[255,258] ([259,260] ;[260,261] ;[261,262] )[262,263] {[264,265] if[267,269] ([270,271] !/~[271,272] ([272,273] ([273,274] name[274,275] =[276,277] name[278,279] )[279,280] ,[280,281] name[282,283] )[283,284] )[284,285] break[286,291] ;[291,292] name[294,295] ([295,296] )[296,297] ;[297,298] }[299,300] if[301,303] ([304,305] !/~[305,306] ([306,307] name[307,308] =[309,310] name[311,312] )[312,313] )[313,314] ;[314,315] else[316,320] name[321,322] ([322,323] )[323,324] ;[324,325] name[326,330] ([330,331] name[331,332] )[332,333] ;[333,334] name[335,340] ([340,341] name[341,342] )[342,343] ;[343,344] name[345,348] name[349,354] ,[354,355] name[356,360] ;[360,361] while[362,367] ([368,369] ([369,370] {[370,371] name[372,377] ,[377,378] name[379,383] }[384,385] =[386,387] name[388,390] .[390,391] name[391,395] ([395,396] )[396,397] )[397,398] )[398,399] {[400,401] if[403,405] ([406,407] name[407,411] )[411,412] break[413,418] ;[418,419] name[421,422] ([422,423] name[423,428] )[428,429] ;[429,430] }[431,432] for[433,436] ([437,438] ;[438,439] ;[439,440] )[440,441] {[442,443] if[445,447] ([448,449] !/~[449,450] ([450,451] {[451,452] name[453,458] }[459,460] =[461,462] name[463,465] .[465,466] name[466,470] ([470,471] )[471,472] )[472,473] )[473,474] break[475,480] ;[480,481] name[483,484] ([484,485] name[485,490] )[490,491] ;[491,492] }[493,494] function[495,503] name[504,508] ([508,509] )[509,510] {[511,512] if[514,516] ([517,518] ([518,519] {[519,520] name[521,526] ,[526,527] name[528,532] }[533,534] =[535,536] name[537,539] .[539,540] name[540,544] ([544,545] )[545,546] )[546,547] )[547,548] return[549,555] ;[555,556] if[558,560] ([561,562] name[562,566] )[566,567] name[568,569] ([569,570] name[570,575] )[575,576] ;[576,577] }[578,579] name[580,581] =[582,583] !/~[584,585] ([585,586] {[586,587] name[588,593] }[594,595] =[596,597] name[598,600] .[600,601] name[601,605] ([605,606] )[606,607] )[607,608] ;[608,609] name[610,614] ([614,615] )[615,616] ;[616,617] end=618
```

## parses: tree

```
Program[0,618] sourceType="module"
  body[0]: FunctionDeclaration[0,191]
    id: Identifier[9,13] name="link"
    params: Identifier[14,19] name="array"
    body: BlockStatement[21,191]
      body[0]: IfStatement[24,56]
        test: UnaryExpression[28,47] prefix operator="!"
          argument: AssignmentExpression[30,46] operator="="
            left: Identifier[30,31] name="n"
            right: MemberExpression[34,46]
              object: Identifier[34,39] name="array"
              property: Identifier[40,46] name="length"
        consequent: ReturnStatement[49,56]
      body[1]: VariableDeclaration[58,94] kind="var"
        declarations[0]: VariableDeclarator[62,63]
          id: Identifier[62,63] name="n"
        declarations[1]: VariableDeclarator[67,72]
          id: Identifier[67,68] name="i"
          init: Literal[71,72] value=0 raw="0"
        declarations[2]: VariableDeclarator[76,88]
          id: Identifier[76,77] name="a"
          init: MemberExpression[80,88] computed
            object: Identifier[80,85] name="array"
            property: Literal[86,87] value=0 raw="0"
        declarations[3]: VariableDeclarator[92,93]
          id: Identifier[92,93] name="b"
      body[2]: WhileStatement[96,158]
        test: BinaryExpression[103,110] operator="<"
          left: UpdateExpression[103,106] prefix operator="++"
            argument: Identifier[105,106] name="i"
          right: Identifier[109,110] name="n"
        body: BlockStatement[112,158]
          body[0]: ExpressionStatement[116,135]
            expression: AssignmentExpression[116,134] operator="="
              left: MemberExpression[116,119]
                object: Identifier[116,117] name="a"
                property: Identifier[118,119] name="n"
              right: AssignmentExpression[122,134] operator="="
                left: Identifier[122,123] name="b"
                right: MemberExpression[126,134] computed
                  object: Identifier[126,131] name="array"
                  property: Identifier[132,133] name="i"
          body[1]: ExpressionStatement[138,146]
            expression: AssignmentExpression[138,145] operator="="
              left: MemberExpression[138,141]
                object: Identifier[138,139] name="b"
                property: Identifier[140,141] name="p"
              right: Identifier[144,145] name="a"
          body[2]: ExpressionStatement[149,155]
            expression: AssignmentExpression[149,154] operator="="
              left: Identifier[149,150] name="a"
              right: Identifier[153,154] name="b"
      body[3]: ExpressionStatement[160,179]
        expression: AssignmentExpression[160,178] operator="="
          left: MemberExpression[160,163]
            object: Identifier[160,161] name="a"
            property: Identifier[162,163] name="n"
          right: AssignmentExpression[166,178] operator="="
            left: Identifier[166,167] name="b"
            right: MemberExpression[170,178] computed
              object: Identifier[170,175] name="array"
              property: Literal[176,177] value=0 raw="0"
      body[4]: ExpressionStatement[181,189]
        expression: AssignmentExpression[181,188] operator="="
          left: MemberExpression[181,184]
            object: Identifier[181,182] name="b"
            property: Identifier[183,184] name="p"
          right: Identifier[187,188] name="a"
  body[1]: FunctionDeclaration[192,254]
    id: Identifier[201,206] name="first"
    params: Identifier[207,208] name="a"
    body: BlockStatement[210,254]
      body[0]: IfStatement[213,240]
        test: UnaryExpression[217,231] prefix operator="!"
          argument: ConditionalExpression[219,230]
            test: Identifier[219,220] name="a"
            consequent: MemberExpression[223,226]
              object: Identifier[223,224] name="a"
              property: Identifier[225,226] name="b"
            alternate: Identifier[229,230] name="c"
        consequent: ReturnStatement[233,240]
      body[1]: ExpressionStatement[242,246]
        expression: CallExpression[242,245]
          callee: Identifier[242,243] name="g"
      body[2]: ExpressionStatement[248,252]
        expression: CallExpression[248,251]
          callee: Identifier[248,249] name="h"
  body[2]: ForStatement[255,300]
    body: BlockStatement[264,300]
      body[0]: IfStatement[267,292]
        test: UnaryExpression[271,284] prefix operator="!"
          argument: SequenceExpression[273,283]
            expressions[0]: AssignmentExpression[274,279] operator="="
              left: Identifier[274,275] name="a"
              right: Identifier[278,279] name="b"
            expressions[1]: Identifier[282,283] name="c"
        consequent: BreakStatement[286,292]
      body[1]: ExpressionStatement[294,298]
        expression: CallExpression[294,297]
          callee: Identifier[294,295] name="g"
  body[3]: IfStatement[301,325]
    test: UnaryExpression[305,313] prefix operator="!"
      argument: AssignmentExpression[307,312] operator="="
        left: Identifier[307,308] name="d"
        right: Identifier[311,312] name="e"
    consequent: EmptyStatement[314,315]
    alternate: ExpressionStatement[321,325]
      expression: CallExpression[321,324]
        callee: Identifier[321,322] name="h"
  body[4]: ExpressionStatement[326,334]
    expression: CallExpression[326,333]
      callee: Identifier[326,330] name="link"
      arguments: Identifier[331,332] name="x"
  body[5]: ExpressionStatement[335,344]
    expression: CallExpression[335,343]
      callee: Identifier[335,340] name="first"
      arguments: Identifier[341,342] name="y"
  body[6]: VariableDeclaration[345,361] kind="let"
    declarations[0]: VariableDeclarator[349,354]
      id: Identifier[349,354] name="value"
    declarations[1]: VariableDeclarator[356,360]
      id: Identifier[356,360] name="done"
  body[7]: WhileStatement[362,432]
    test: AssignmentExpression[370,397] operator="="
      left: ObjectPattern[370,385]
        properties[0]: Property[372,377] shorthand kind="init"
          key: Identifier[372,377] name="value"
          value: Identifier[372,377] name="value"
        properties[1]: Property[379,383] shorthand kind="init"
          key: Identifier[379,383] name="done"
          value: Identifier[379,383] name="done"
      right: CallExpression[388,397]
        callee: MemberExpression[388,395]
          object: Identifier[388,390] name="it"
          property: Identifier[391,395] name="next"
    body: BlockStatement[400,432]
      body[0]: IfStatement[403,419]
        test: Identifier[407,411] name="done"
        consequent: BreakStatement[413,419]
      body[1]: ExpressionStatement[421,430]
        expression: CallExpression[421,429]
          callee: Identifier[421,422] name="g"
          arguments: Identifier[423,428] name="value"
  body[8]: ForStatement[433,494]
    body: BlockStatement[442,494]
      body[0]: IfStatement[445,481]
        test: UnaryExpression[449,473] prefix operator="!"
          argument: AssignmentExpression[451,472] operator="="
            left: ObjectPattern[451,460]
              properties: Property[453,458] shorthand kind="init"
                key: Identifier[453,458] name="value"
                value: Identifier[453,458] name="value"
            right: CallExpression[463,472]
              callee: MemberExpression[463,470]
                object: Identifier[463,465] name="it"
                property: Identifier[466,470] name="next"
        consequent: BreakStatement[475,481]
      body[1]: ExpressionStatement[483,492]
        expression: CallExpression[483,491]
          callee: Identifier[483,484] name="g"
          arguments: Identifier[485,490] name="value"
  body[9]: FunctionDeclaration[495,579]
    id: Identifier[504,508] name="last"
    body: BlockStatement[511,579]
      body[0]: IfStatement[514,556]
        test: AssignmentExpression[519,546] operator="="
          left: ObjectPattern[519,534]
            properties[0]: Property[521,526] shorthand kind="init"
              key: Identifier[521,526] name="value"
              value: Identifier[521,526] name="value"
            properties[1]: Property[528,532] shorthand kind="init"
              key: Identifier[528,532] name="done"
              value: Identifier[528,532] name="done"
          right: CallExpression[537,546]
            callee: MemberExpression[537,544]
              object: Identifier[537,539] name="it"
              property: Identifier[540,544] name="next"
        consequent: ReturnStatement[549,556]
      body[1]: IfStatement[558,577]
        test: Identifier[562,566] name="done"
        consequent: ExpressionStatement[568,577]
          expression: CallExpression[568,576]
            callee: Identifier[568,569] name="g"
            arguments: Identifier[570,575] name="value"
  body[10]: ExpressionStatement[580,609]
    expression: AssignmentExpression[580,608] operator="="
      left: Identifier[580,581] name="x"
      right: UnaryExpression[584,608] prefix operator="!"
        argument: AssignmentExpression[586,607] operator="="
          left: ObjectPattern[586,595]
            properties: Property[588,593] shorthand kind="init"
              key: Identifier[588,593] name="value"
              value: Identifier[588,593] name="value"
          right: CallExpression[598,607]
            callee: MemberExpression[598,605]
              object: Identifier[598,600] name="it"
              property: Identifier[601,605] name="next"
  body[11]: ExpressionStatement[610,617]
    expression: CallExpression[610,616]
      callee: Identifier[610,614] name="last"
```

## prints {"mode":"beautify"}: code

```
function link(array) {
  if (!(n = array.length)) return;
  var n, i = 0, a = array[0], b;
  while (++i < n) {
    a.n = b = array[i];
    b.p = a;
    a = b;
  }
  a.n = b = array[0];
  b.p = a;
}
function first(a) {
  if (!(a ? a.b : c)) return;
  g();
  h();
}
for (;;) {
  if (!(a = b, c)) break;
  g();
}
if (!(d = e)) ; else h();
link(x);
first(y);
let value, done;
while (({ value, done } = it.next())) {
  if (done) break;
  g(value);
}
for (;;) {
  if (!({ value } = it.next())) break;
  g(value);
}
function last() {
  if (({ value, done } = it.next())) return;
  if (done) g(value);
}
x = !({ value } = it.next());
last();
```

## prints {"mode":"minify"}: code

```
function link(array){if(!(n=array.length))return;var n,i=0,a=array[0],b;while(++i<n){a.n=b=array[i];b.p=a;a=b}a.n=b=array[0];b.p=a}function first(a){if(!(a?a.b:c))return;g();h()}for(;;){if(!(a=b,c))break;g()}if(!(d=e));else h();link(x);first(y);let value,done;while(({value,done}=it.next())){if(done)break;g(value)}for(;;){if(!({value}=it.next()))break;g(value)}function last(){if(({value,done}=it.next()))return;if(done)g(value)}x=!({value}=it.next());last();
```

## prints {"mode":"copy"}: code

```
function link(array) {
	if (!(n = array.length)) return;
	var n,
		i = 0,
		a = array[0],
		b;
	while (++i < n) {
		a.n = b = array[i];
		b.p = a;
		a = b;
	}
	a.n = b = array[0];
	b.p = a;
}
function first(a) {
	if (!(a ? a.b : c)) return;
	g();
	h();
}
for (;;) {
	if (!((a = b), c)) break;
	g();
}
if (!(d = e));
else h();
link(x);
first(y);
let value, done;
while (({ value, done } = it.next())) {
	if (done) break;
	g(value);
}
for (;;) {
	if (!({ value } = it.next())) break;
	g(value);
}
function last() {
	if (({ value, done } = it.next())) return;
	if (done) g(value);
}
x = !({ value } = it.next());
last();

```
