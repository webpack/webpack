## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,126|77,126|75,77]// var[127,130] name[131,134] =[135,136] name[137,144] .[144,145] name[145,148] ;[148,149] var[150,153] name[154,155] =[156,157] {[158,159] name[160,161] :[161,162] num[163,164] }[165,166] ,[166,167] name[168,169] =[170,171] num[172,173] ,[173,174] name[175,176] =[177,178] string[179,182|180,181]="x" ,[182,183] name[184,185] =[186,187] string[188,191|189,190]="y" ;[191,192] function[193,201] name[202,203] ([203,204] )[204,205] {[206,207] return[208,214] [[215,216] num[216,217] ][217,218] ;[218,219] }[220,221] function[222,230] name[231,232] ([232,233] )[233,234] {[235,236] }[236,237] name[238,241] ([241,242] ([242,243] ([243,244] )[244,245] =>[246,248] {[249,250] }[250,251] )[251,252] ([252,253] name[253,254] .[254,255] name[255,256] )[256,257] )[257,258] ;[258,259] name[260,263] ([263,264] ([264,265] ([265,266] )[266,267] =>[268,270] {[271,272] }[272,273] )[273,274] ([274,275] name[275,276] +/-[277,278] name[279,280] )[280,281] )[281,282] ;[282,283] name[284,287] ([287,288] ([288,289] ([289,290] )[290,291] =>[292,294] {[295,296] }[296,297] )[297,298] ([298,299] name[299,300] ,[300,301] name[302,303] )[303,304] )[304,305] ;[305,306] name[307,310] ([310,311] ([311,312] ([312,313] )[313,314] =>[315,317] {[318,319] }[319,320] )[320,321] ([321,322] +/-[322,323] name[323,324] )[324,325] )[325,326] ;[326,327] name[328,331] ([331,332] ([332,333] ([333,334] )[334,335] =>[336,338] {[339,340] }[340,341] )[341,342] ([342,343] name[343,344] ++/--[344,346] )[346,347] )[347,348] ;[348,349] name[350,353] ([353,354] ([354,355] ([355,356] )[356,357] =>[358,360] {[361,362] }[362,363] )[363,364] ([364,365] !/~[365,366] name[366,367] ([367,368] )[368,369] )[369,370] )[370,371] ;[371,372] name[373,376] ([376,377] ([377,378] ([378,379] )[379,380] =>[381,383] {[384,385] }[385,386] )[386,387] ([387,388] name[388,389] ([389,390] )[390,391] ==/!=/===/!==[392,394] name[395,396] )[396,397] )[397,398] ;[398,399] name[400,403] ([403,404] ([404,405] ([405,406] )[406,407] =>[408,410] {[411,412] }[412,413] )[413,414] ([414,415] !/~[415,416] name[416,417] )[417,418] )[418,419] ;[419,420] name[421,424] ([424,425] ([425,426] ([426,427] )[427,428] =>[429,431] {[432,433] }[433,434] )[434,435] ([435,436] string[436,439|437,438]="x" +/-[440,441] name[442,443] )[443,444] )[444,445] ;[445,446] name[447,450] ([450,451] ([451,452] ([452,453] )[453,454] =>[455,457] {[458,459] }[459,460] )[460,461] ([461,462] name[462,463] ([463,464] name[464,465] )[465,466] [[466,467] num[467,468] ][468,469] )[469,470] )[470,471] ;[471,472] name[473,476] ([476,477] ([477,478] ([478,479] )[479,480] =>[481,483] {[484,485] }[485,486] )[486,487] ([487,488] name[488,489] ([489,490] )[490,491] ?.[491,493] name[493,494] )[494,495] )[495,496] ;[496,497] name[498,501] ([501,502] ([502,503] ([503,504] )[504,505] =>[506,508] {[509,510] }[510,511] )[511,512] ([512,513] name[513,514] ([514,515] )[515,516] ?[517,518] name[519,520] :[521,522] name[523,524] )[524,525] )[525,526] ;[526,527] name[528,531] ([531,532] ([532,533] ([533,534] )[534,535] =>[536,538] {[539,540] }[540,541] )[541,542] ([542,543] string[543,546|544,545]="b" in[547,549] name[550,551] )[551,552] )[552,553] ;[553,554] name[555,558] ([558,559] ([559,560] ([560,561] )[561,562] =>[563,565] {[566,567] }[567,568] )[568,569] ([569,570] name[570,571] *[572,573] name[574,575] )[575,576] )[576,577] ;[577,578] name[579,582] ([582,583] ([583,584] ([584,585] )[585,586] =>[587,589] {[590,591] }[591,592] )[592,593] ([593,594] regexp[594,597|595,596]=/x/ .[597,598] name[598,602] ([602,603] name[603,604] )[604,605] )[605,606] )[606,607] ;[607,608] function[609,617] name[618,619] ([619,620] )[620,621] {[622,623] return[624,630] ([631,632] ([632,633] )[633,634] =>[635,637] {[638,639] }[639,640] )[640,641] ([641,642] `[642,643] template[643,643] ${[643,645] name[645,646] }[646,647] template[647,647] `[647,648] )[648,649] ;[649,650] }[651,652] function[653,661] name[662,663] ([663,664] )[664,665] {[666,667] if[668,670] ([671,672] name[672,673] )[673,674] return[675,681] ([682,683] ([683,684] )[684,685] =>[686,688] {[689,690] }[690,691] )[691,692] ([692,693] regexp[693,696|694,695]=/x/ .[696,697] name[697,701] ([701,702] name[702,703] )[703,704] )[704,705] ;[705,706] return[707,713] num[714,715] ;[715,716] }[717,718] function[719,727] name[728,729] ([729,730] )[730,731] {[732,733] var[734,737] name[738,739] =[740,741] ([742,743] ([743,744] )[744,745] =>[746,748] {[749,750] }[750,751] )[751,752] ([752,753] name[753,754] ([754,755] )[755,756] )[756,757] ;[757,758] }[759,760] name[761,764] ([764,765] name[765,766] ([766,767] )[767,768] ,[768,769] name[770,771] ([771,772] )[772,773] ,[773,774] name[775,776] ([776,777] )[777,778] )[778,779] ;[779,780] end=781
```

## parses: tree

```
Program[0,781] sourceType="module"
  body[0]: VariableDeclaration[127,149] kind="var"
    declarations: VariableDeclarator[131,148]
      id: Identifier[131,134] name="use"
      init: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
  body[1]: VariableDeclaration[150,192] kind="var"
    declarations[0]: VariableDeclarator[154,166]
      id: Identifier[154,155] name="a"
      init: ObjectExpression[158,166]
        properties: Property[160,164] kind="init"
          key: Identifier[160,161] name="b"
          value: Literal[163,164] value=1 raw="1"
    declarations[1]: VariableDeclarator[168,173]
      id: Identifier[168,169] name="b"
      init: Literal[172,173] value=2 raw="2"
    declarations[2]: VariableDeclarator[175,182]
      id: Identifier[175,176] name="s"
      init: Literal[179,182] value="x" raw="\"x\""
    declarations[3]: VariableDeclarator[184,191]
      id: Identifier[184,185] name="y"
      init: Literal[188,191] value="y" raw="\"y\""
  body[2]: FunctionDeclaration[193,221]
    id: Identifier[202,203] name="f"
    body: BlockStatement[206,221]
      body: ReturnStatement[208,219]
        argument: ArrayExpression[215,218]
          elements: Literal[216,217] value=3 raw="3"
  body[3]: FunctionDeclaration[222,237]
    id: Identifier[231,232] name="x"
    body: BlockStatement[235,237]
  body[4]: ExpressionStatement[238,259]
    expression: CallExpression[238,258]
      callee: Identifier[238,241] name="use"
      arguments: CallExpression[242,257]
        callee: ArrowFunctionExpression[243,251]
          body: BlockStatement[249,251]
        arguments: MemberExpression[253,256]
          object: Identifier[253,254] name="a"
          property: Identifier[255,256] name="b"
  body[5]: ExpressionStatement[260,283]
    expression: CallExpression[260,282]
      callee: Identifier[260,263] name="use"
      arguments: CallExpression[264,281]
        callee: ArrowFunctionExpression[265,273]
          body: BlockStatement[271,273]
        arguments: BinaryExpression[275,280] operator="+"
          left: Identifier[275,276] name="a"
          right: Identifier[279,280] name="b"
  body[6]: ExpressionStatement[284,306]
    expression: CallExpression[284,305]
      callee: Identifier[284,287] name="use"
      arguments: CallExpression[288,304]
        callee: ArrowFunctionExpression[289,297]
          body: BlockStatement[295,297]
        arguments[0]: Identifier[299,300] name="a"
        arguments[1]: Identifier[302,303] name="b"
  body[7]: ExpressionStatement[307,327]
    expression: CallExpression[307,326]
      callee: Identifier[307,310] name="use"
      arguments: CallExpression[311,325]
        callee: ArrowFunctionExpression[312,320]
          body: BlockStatement[318,320]
        arguments: UnaryExpression[322,324] prefix operator="-"
          argument: Identifier[323,324] name="a"
  body[8]: ExpressionStatement[328,349]
    expression: CallExpression[328,348]
      callee: Identifier[328,331] name="use"
      arguments: CallExpression[332,347]
        callee: ArrowFunctionExpression[333,341]
          body: BlockStatement[339,341]
        arguments: UpdateExpression[343,346] operator="++"
          argument: Identifier[343,344] name="b"
  body[9]: ExpressionStatement[350,372]
    expression: CallExpression[350,371]
      callee: Identifier[350,353] name="use"
      arguments: CallExpression[354,370]
        callee: ArrowFunctionExpression[355,363]
          body: BlockStatement[361,363]
        arguments: UnaryExpression[365,369] prefix operator="!"
          argument: CallExpression[366,369]
            callee: Identifier[366,367] name="f"
  body[10]: ExpressionStatement[373,399]
    expression: CallExpression[373,398]
      callee: Identifier[373,376] name="use"
      arguments: CallExpression[377,397]
        callee: ArrowFunctionExpression[378,386]
          body: BlockStatement[384,386]
        arguments: BinaryExpression[388,396] operator="!="
          left: CallExpression[388,391]
            callee: Identifier[388,389] name="f"
          right: Identifier[395,396] name="b"
  body[11]: ExpressionStatement[400,420]
    expression: CallExpression[400,419]
      callee: Identifier[400,403] name="use"
      arguments: CallExpression[404,418]
        callee: ArrowFunctionExpression[405,413]
          body: BlockStatement[411,413]
        arguments: UnaryExpression[415,417] prefix operator="~"
          argument: Identifier[416,417] name="a"
  body[12]: ExpressionStatement[421,446]
    expression: CallExpression[421,445]
      callee: Identifier[421,424] name="use"
      arguments: CallExpression[425,444]
        callee: ArrowFunctionExpression[426,434]
          body: BlockStatement[432,434]
        arguments: BinaryExpression[436,443] operator="+"
          left: Literal[436,439] value="x" raw="'x'"
          right: Identifier[442,443] name="y"
  body[13]: ExpressionStatement[447,472]
    expression: CallExpression[447,471]
      callee: Identifier[447,450] name="use"
      arguments: CallExpression[451,470]
        callee: ArrowFunctionExpression[452,460]
          body: BlockStatement[458,460]
        arguments: MemberExpression[462,469] computed
          object: CallExpression[462,466]
            callee: Identifier[462,463] name="f"
            arguments: Identifier[464,465] name="x"
          property: Literal[467,468] value=0 raw="0"
  body[14]: ExpressionStatement[473,497]
    expression: CallExpression[473,496]
      callee: Identifier[473,476] name="use"
      arguments: CallExpression[477,495]
        callee: ArrowFunctionExpression[478,486]
          body: BlockStatement[484,486]
        arguments: ChainExpression[488,494]
          expression: MemberExpression[488,494] optional
            object: CallExpression[488,491]
              callee: Identifier[488,489] name="f"
            property: Identifier[493,494] name="b"
  body[15]: ExpressionStatement[498,527]
    expression: CallExpression[498,526]
      callee: Identifier[498,501] name="use"
      arguments: CallExpression[502,525]
        callee: ArrowFunctionExpression[503,511]
          body: BlockStatement[509,511]
        arguments: ConditionalExpression[513,524]
          test: CallExpression[513,516]
            callee: Identifier[513,514] name="f"
          consequent: Identifier[519,520] name="b"
          alternate: Identifier[523,524] name="s"
  body[16]: ExpressionStatement[528,554]
    expression: CallExpression[528,553]
      callee: Identifier[528,531] name="use"
      arguments: CallExpression[532,552]
        callee: ArrowFunctionExpression[533,541]
          body: BlockStatement[539,541]
        arguments: BinaryExpression[543,551] operator="in"
          left: Literal[543,546] value="b" raw="\"b\""
          right: Identifier[550,551] name="a"
  body[17]: ExpressionStatement[555,578]
    expression: CallExpression[555,577]
      callee: Identifier[555,558] name="use"
      arguments: CallExpression[559,576]
        callee: ArrowFunctionExpression[560,568]
          body: BlockStatement[566,568]
        arguments: BinaryExpression[570,575] operator="*"
          left: Identifier[570,571] name="b"
          right: Identifier[574,575] name="b"
  body[18]: ExpressionStatement[579,608]
    expression: CallExpression[579,607]
      callee: Identifier[579,582] name="use"
      arguments: CallExpression[583,606]
        callee: ArrowFunctionExpression[584,592]
          body: BlockStatement[590,592]
        arguments: CallExpression[594,605]
          callee: MemberExpression[594,602]
            object: Literal[594,597] raw="/x/"
            property: Identifier[598,602] name="test"
          arguments: Identifier[603,604] name="s"
  body[19]: FunctionDeclaration[609,652]
    id: Identifier[618,619] name="g"
    body: BlockStatement[622,652]
      body: ReturnStatement[624,650]
        argument: CallExpression[631,649]
          callee: ArrowFunctionExpression[632,640]
            body: BlockStatement[638,640]
          arguments: TemplateLiteral[642,648]
            quasis[0]: TemplateElement[643,643] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[647,647] value={"raw":"","cooked":""} tail
            expressions: Identifier[645,646] name="a"
  body[20]: FunctionDeclaration[653,718]
    id: Identifier[662,663] name="h"
    body: BlockStatement[666,718]
      body[0]: IfStatement[668,706]
        test: Identifier[672,673] name="a"
        consequent: ReturnStatement[675,706]
          argument: CallExpression[682,705]
            callee: ArrowFunctionExpression[683,691]
              body: BlockStatement[689,691]
            arguments: CallExpression[693,704]
              callee: MemberExpression[693,701]
                object: Literal[693,696] raw="/x/"
                property: Identifier[697,701] name="test"
              arguments: Identifier[702,703] name="s"
      body[1]: ReturnStatement[707,716]
        argument: Literal[714,715] value=1 raw="1"
  body[21]: FunctionDeclaration[719,760]
    id: Identifier[728,729] name="k"
    body: BlockStatement[732,760]
      body: VariableDeclaration[734,758] kind="var"
        declarations: VariableDeclarator[738,757]
          id: Identifier[738,739] name="v"
          init: CallExpression[742,757]
            callee: ArrowFunctionExpression[743,751]
              body: BlockStatement[749,751]
            arguments: CallExpression[753,756]
              callee: Identifier[753,754] name="f"
  body[22]: ExpressionStatement[761,780]
    expression: CallExpression[761,779]
      callee: Identifier[761,764] name="use"
      arguments[0]: CallExpression[765,768]
        callee: Identifier[765,766] name="g"
      arguments[1]: CallExpression[770,773]
        callee: Identifier[770,771] name="h"
      arguments[2]: CallExpression[775,778]
        callee: Identifier[775,776] name="k"
```

## prints {"mode":"beautify"}: code

```
var use = console.log;
var a = { b: 1 }, b = 2, s = "x", y = "y";
function f() {
  return [3];
}
function x() {}
use((() => {})(a.b));
use((() => {})(a + b));
use((() => {})(a, b));
use((() => {})(-a));
use((() => {})(b++));
use((() => {})(!f()));
use((() => {})(f() != b));
use((() => {})(~a));
use((() => {})("x" + y));
use((() => {})(f(x)[0]));
use((() => {})(f()?.b));
use((() => {})(f() ? b : s));
use((() => {})("b" in a));
use((() => {})(b * b));
use((() => {})(/x/.test(s)));
function g() {
  return (() => {})(`${a}`);
}
function h() {
  if (a) return (() => {})(/x/.test(s));
  return 1;
}
function k() {
  var v = (() => {})(f());
}
use(g(), h(), k());
```

## prints {"mode":"minify"}: code

```
var use=console.log;var a={b:1},b=2,s="x",y="y";function f(){return[3]}function x(){}use((()=>{})(a.b));use((()=>{})(a+b));use((()=>{})(a,b));use((()=>{})(-a));use((()=>{})(b++));use((()=>{})(!f()));use((()=>{})(f()!=b));use((()=>{})(~a));use((()=>{})("x"+y));use((()=>{})(f(x)[0]));use((()=>{})(f()?.b));use((()=>{})(f()?b:s));use((()=>{})("b"in a));use((()=>{})(b*b));use((()=>{})(/x/.test(s)));function g(){return(()=>{})(`${a}`)}function h(){if(a)return(()=>{})(/x/.test(s));return 1}function k(){var v=(()=>{})(f())}use(g(),h(),k());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var use=console.log,a={b:1},b=2,s="x",y="y";function f(){return[3]}function x(){}use(void a.b),use(void 0),use(void 0),use(void-a),use(void b++),use(void!f()),use(void(f()!=b)),use(void~a),use(void 0),use(void f()[0]),use(void f()?.b),use(void(f()?b:s)),use(void("b"in a)),use(void 0),use((/x/.test(s),void 0));function g(){`${a}`}function h(){return a?(()=>{})(/x/.test(s)):1}function k(){f()}use(g(),h(),k());
```

## prints {"mode":"copy"}: code

```
// An empty call's lone argument prints as `void`'s operand, parenthesized
// only where it binds looser than a unary operand.
var use = console.log;
var a = { b: 1 }, b = 2, s = "x", y = "y";
function f() { return [3]; }
function x() {}
use((() => {})(a.b));
use((() => {})(a + b));
use((() => {})(a, b));
use((() => {})(-a));
use((() => {})(b++));
use((() => {})(!f()));
use((() => {})(f() != b));
use((() => {})(~a));
use((() => {})('x' + y));
use((() => {})(f(x)[0]));
use((() => {})(f()?.b));
use((() => {})(f() ? b : s));
use((() => {})("b" in a));
use((() => {})(b * b));
use((() => {})(/x/.test(s)));
function g() { return (() => {})(`${a}`); }
function h() { if (a) return (() => {})(/x/.test(s)); return 1; }
function k() { var v = (() => {})(f()); }
use(g(), h(), k());

```
