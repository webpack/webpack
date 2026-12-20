## tokenizes: tokens

```
comment[0,28|2,28|0,2]// class[29,34] name[35,37] extends[38,45] ([46,47] ([47,48] )[48,49] =>[50,52] {[53,54] }[54,55] )[55,56] {[57,58] }[58,59] comment[61,86|63,86|61,63]// class[87,92] name[93,95] extends[96,103] ([104,105] name[105,106] =[107,108] name[109,110] )[110,111] {[112,113] }[113,114] comment[116,136|118,136|116,118]// name[137,142] function[143,151] name[152,153] ([153,154] )[154,155] {[156,157] class[160,165] name[166,167] extends[168,175] ([176,177] name[177,182] name[183,184] )[184,185] {[186,187] }[187,188] }[189,190] comment[192,213|194,213|192,194]// class[214,219] name[220,222] extends[223,230] ([231,232] name[232,233] +/-[234,235] name[236,237] )[237,238] {[239,240] }[240,241] comment[243,262|245,262|243,245]// class[263,268] name[269,271] extends[272,279] name[280,281] ([281,282] )[282,283] {[284,285] }[285,286] comment[288,308|290,308|288,290]// class[309,314] name[315,317] extends[318,325] class[326,331] {[332,333] }[333,334] {[335,336] }[336,337] comment[339,365|341,365|339,341]// class[366,371] name[372,374] extends[375,382] ([383,384] name[384,385] ?[386,387] name[388,389] :[390,391] name[392,393] )[393,394] {[395,396] }[396,397] comment[399,422|401,422|399,401]// class[423,428] name[429,431] extends[432,439] ([440,441] function[441,449] ([449,450] )[450,451] {[452,453] }[453,454] )[454,455] {[456,457] }[457,458] comment[460,482|462,482|460,462]// class[483,488] name[489,491] extends[492,499] ([500,501] name[501,502] ||[503,505] name[506,507] )[507,508] {[509,510] }[510,511] comment[513,534|515,534|513,515]// class[535,540] name[541,543] extends[544,551] name[552,553] .[553,554] name[554,555] {[556,557] }[557,558] comment[560,578|562,578|560,562]// class[579,584] name[585,588] extends[589,596] ([597,598] new[598,601] name[602,603] ([603,604] )[604,605] )[605,606] {[607,608] }[608,609] comment[611,632|613,632|611,613]// class[633,638] name[639,642] extends[643,650] ([651,652] {[652,653] }[653,654] )[654,655] {[656,657] }[657,658] comment[660,683|662,683|660,662]// class[684,689] name[690,693] extends[694,701] ([702,703] name[703,704] ,[704,705] name[706,707] )[707,708] {[709,710] }[710,711] comment[713,742|715,742|713,715]// class[743,748] name[749,752] extends[753,760] `[761,762] template[762,762] `[762,763] {[764,765] }[765,766] comment[768,788|770,788|768,770]// class[789,794] name[795,798] extends[799,806] ([807,808] void[808,812] name[813,814] )[814,815] {[816,817] }[817,818] comment[820,841|822,841|820,822]// class[842,847] name[848,851] extends[852,859] ([860,861] ++/--[861,863] name[863,864] )[864,865] {[866,867] }[867,868] comment[870,890|872,890|870,872]// function[891,899] *[899,900] name[901,903] ([903,904] )[904,905] {[906,907] comment[910,939|912,939|910,912]// comment[942,973|944,973|942,944]// }[974,975] name[977,978] =[979,980] class[981,986] extends[987,994] ([995,996] ++/--[996,998] name[998,999] )[999,1000] {[1001,1002] }[1002,1003] end=1004
```

## parses: tree

```
Program[0,1004] sourceType="module"
  body[0]: ClassDeclaration[29,59]
    id: Identifier[35,37] name="a1"
    superClass: ArrowFunctionExpression[47,55]
      body: BlockStatement[53,55]
    body: ClassBody[57,59]
  body[1]: ClassDeclaration[87,114]
    id: Identifier[93,95] name="a2"
    superClass: AssignmentExpression[105,110] operator="="
      left: Identifier[105,106] name="b"
      right: Identifier[109,110] name="c"
    body: ClassBody[112,114]
  body[2]: FunctionDeclaration[137,190] async
    id: Identifier[152,153] name="f"
    body: BlockStatement[156,190]
      body: ClassDeclaration[160,188]
        id: Identifier[166,167] name="a"
        superClass: AwaitExpression[177,184]
          argument: Identifier[183,184] name="b"
        body: ClassBody[186,188]
  body[3]: ClassDeclaration[214,241]
    id: Identifier[220,222] name="a3"
    superClass: BinaryExpression[232,237] operator="+"
      left: Identifier[232,233] name="b"
      right: Identifier[236,237] name="c"
    body: ClassBody[239,241]
  body[4]: ClassDeclaration[263,286]
    id: Identifier[269,271] name="a4"
    superClass: CallExpression[280,283]
      callee: Identifier[280,281] name="b"
    body: ClassBody[284,286]
  body[5]: ClassDeclaration[309,337]
    id: Identifier[315,317] name="a5"
    superClass: ClassExpression[326,334]
      body: ClassBody[332,334]
    body: ClassBody[335,337]
  body[6]: ClassDeclaration[366,397]
    id: Identifier[372,374] name="a6"
    superClass: ConditionalExpression[384,393]
      test: Identifier[384,385] name="b"
      consequent: Identifier[388,389] name="c"
      alternate: Identifier[392,393] name="d"
    body: ClassBody[395,397]
  body[7]: ClassDeclaration[423,458]
    id: Identifier[429,431] name="a7"
    superClass: FunctionExpression[441,454]
      body: BlockStatement[452,454]
    body: ClassBody[456,458]
  body[8]: ClassDeclaration[483,511]
    id: Identifier[489,491] name="a8"
    superClass: LogicalExpression[501,507] operator="||"
      left: Identifier[501,502] name="b"
      right: Identifier[506,507] name="c"
    body: ClassBody[509,511]
  body[9]: ClassDeclaration[535,558]
    id: Identifier[541,543] name="a9"
    superClass: MemberExpression[552,555]
      object: Identifier[552,553] name="b"
      property: Identifier[554,555] name="c"
    body: ClassBody[556,558]
  body[10]: ClassDeclaration[579,609]
    id: Identifier[585,588] name="a10"
    superClass: NewExpression[598,605]
      callee: Identifier[602,603] name="B"
    body: ClassBody[607,609]
  body[11]: ClassDeclaration[633,658]
    id: Identifier[639,642] name="a11"
    superClass: ObjectExpression[652,654]
    body: ClassBody[656,658]
  body[12]: ClassDeclaration[684,711]
    id: Identifier[690,693] name="a12"
    superClass: SequenceExpression[703,707]
      expressions[0]: Identifier[703,704] name="b"
      expressions[1]: Identifier[706,707] name="c"
    body: ClassBody[709,711]
  body[13]: ClassDeclaration[743,766]
    id: Identifier[749,752] name="a13"
    superClass: TemplateLiteral[761,763]
      quasis: TemplateElement[762,762] value={"raw":"","cooked":""} tail
    body: ClassBody[764,766]
  body[14]: ClassDeclaration[789,818]
    id: Identifier[795,798] name="a14"
    superClass: UnaryExpression[808,814] prefix operator="void"
      argument: Identifier[813,814] name="b"
    body: ClassBody[816,818]
  body[15]: ClassDeclaration[842,868]
    id: Identifier[848,851] name="a15"
    superClass: UpdateExpression[861,864] prefix operator="++"
      argument: Identifier[863,864] name="b"
    body: ClassBody[866,868]
  body[16]: FunctionDeclaration[891,975] generator
    id: Identifier[901,903] name="f2"
    body: BlockStatement[906,975]
  body[17]: ExpressionStatement[977,1003]
    expression: AssignmentExpression[977,1003] operator="="
      left: Identifier[977,978] name="x"
      right: ClassExpression[981,1003]
        superClass: UpdateExpression[996,999] prefix operator="++"
          argument: Identifier[998,999] name="b"
        body: ClassBody[1001,1003]
```

## prints {"mode":"beautify"}: code

```
class a1 extends(() => {}){}
class a2 extends(b = c){}
async function f() {
  class a extends(await b){}
}
class a3 extends(b + c){}
class a4 extends(b()){}
class a5 extends class {} {}
class a6 extends(b ? c : d){}
class a7 extends function () {} {}
class a8 extends(b || c){}
class a9 extends b.c {}
class a10 extends(new B()){}
class a11 extends({}){}
class a12 extends(b, c){}
class a13 extends(``){}
class a14 extends(void b){}
class a15 extends(++b){}
function* f2() {}

x = class extends(++b){};
```

## prints {"mode":"minify"}: code

```
class a1 extends(()=>{}){}class a2 extends(b=c){}async function f(){class a extends(await b){}}class a3 extends(b+c){}class a4 extends(b()){}class a5 extends class{}{}class a6 extends(b?c:d){}class a7 extends function(){}{}class a8 extends(b||c){}class a9 extends b.c{}class a10 extends(new B){}class a11 extends({}){}class a12 extends(b,c){}class a13 extends(``){}class a14 extends(void b){}class a15 extends(++b){}function*f2(){}x=class extends(++b){};
```

## prints {"mode":"copy"}: code

```
// "ArrowFunctionExpression"
class a1 extends (() => {}) {}

// "AssignmentExpression"
class a2 extends (b = c) {}

// "AwaitExpression"
async function f() {
  class a extends (await b) {}
}

// "BinaryExpression"
class a3 extends (b + c) {}

// "CallExpression"
class a4 extends b() {}

// "ClassExpression"
class a5 extends class {} {}

// "ConditionalExpression"
class a6 extends (b ? c : d) {}

// "FunctionExpression"
class a7 extends (function() {}) {}

// "LogicalExpression"
class a8 extends (b || c) {}

// "MemberExpression"
class a9 extends b.c {}

// "NewExpression"
class a10 extends (new B()) {}

// "ObjectExpression"
class a11 extends ({}) {}

// "SequenceExpression"
class a12 extends (b, c) {}

// "TaggedTemplateExpression"
class a13 extends `` {}

// "UnaryExpression"
class a14 extends (void b) {}

// "UpdateExpression"
class a15 extends (++b) {}

// "YieldExpression"
function* f2() {
  // Flow has a bug parsing it.
  // class a extends (yield 1) {}
}

x = class extends (++b) {}

```
