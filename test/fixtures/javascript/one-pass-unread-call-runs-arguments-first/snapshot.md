## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,120|75,120|73,75]// var[121,124] name[125,128] =[129,130] [[131,132] ][132,133] ;[133,134] function[135,143] name[144,146] ([146,147] name[147,152] )[152,153] {[154,155] name[157,160] .[160,161] name[161,165] ([165,166] string[166,171|167,170]="id " +/-[172,173] name[174,179] )[179,180] ;[180,181] return[183,189] name[190,195] ;[195,196] }[197,198] ([199,200] function[200,208] ([209,210] name[210,216] )[216,217] {[218,219] const[221,226] name[227,233] =[234,235] name[236,239] .[239,240] name[240,244] ([244,245] string[245,251|246,250]="body" )[251,252] ;[252,253] name[255,261] &&[262,264] name[265,271] [[271,272] name[272,278] ][278,279] ;[279,280] }[281,282] )[282,283] ([283,284] name[284,286] ([286,287] null[287,291] )[291,292] )[292,293] ;[293,294] ([295,296] function[296,304] ([305,306] name[306,307] ,[307,308] name[309,310] )[310,311] {[312,313] name[315,318] .[318,319] name[319,323] ([323,324] string[324,329|325,328]="two" )[329,330] ;[330,331] }[332,333] )[333,334] ([334,335] name[335,337] ([337,338] num[338,339] )[339,340] ,[340,341] name[342,344] ([344,345] num[345,346] )[346,347] )[347,348] ;[348,349] ([350,351] function[351,359] ([360,361] name[361,362] )[362,363] {[364,365] if[367,369] ([370,371] name[371,374] .[374,375] name[375,381] </>/<=/>=[382,383] num[384,387] )[387,388] return[389,395] ;[395,396] name[398,401] .[401,402] name[402,406] ([406,407] string[407,415|408,414]="tested" )[415,416] ;[416,417] }[418,419] )[419,420] ([420,421] name[421,423] ([423,424] num[424,425] )[425,426] )[426,427] ;[427,428] ([429,430] ([430,431] name[431,432] )[432,433] =>[434,436] {[437,438] const[440,445] name[446,447] =[448,449] name[450,452] ([452,453] num[453,454] )[454,455] ;[455,456] name[458,461] .[461,462] name[462,466] ([466,467] name[467,468] )[468,469] ;[469,470] }[471,472] )[472,473] ([473,474] name[474,476] ([476,477] num[477,478] )[478,479] )[479,480] ;[480,481] ([482,483] function[483,491] ([492,493] name[493,494] )[494,495] {[496,497] name[499,502] .[502,503] name[503,507] ([507,508] string[508,514|509,513]="pure" )[514,515] ;[515,516] }[517,518] )[518,519] ([519,520] num[520,521] )[521,522] ;[522,523] ([524,525] function[525,533] ([534,535] name[535,536] )[536,537] {[538,539] var[541,544] name[545,546] =[547,548] string[549,555|550,554]="GOOD" +/-[556,557] name[558,559] ,[559,560] name[563,564] =[565,566] string[567,572|568,571]="BAD" ,[572,573] name[576,577] =[578,579] string[580,583|581,582]="!" ,[583,584] name[587,588] =[589,590] name[591,592] ;[592,593] name[595,598] .[598,599] name[599,603] ([603,604] name[604,605] +/-[606,607] name[608,609] )[609,610] ;[610,611] }[612,613] )[613,614] ([614,615] string[615,618|616,617]="!" )[618,619] ;[619,620] ([621,622] function[622,630] ([631,632] name[632,633] )[633,634] {[635,636] var[638,641] name[642,648] ;[648,649] name[651,654] .[654,655] name[655,659] ([659,660] string[660,666|661,665]="late" )[666,667] ;[667,668] name[670,676] =[677,678] num[679,680] ;[680,681] }[682,683] )[683,684] ([684,685] name[685,687] ([687,688] num[688,689] )[689,690] )[690,691] ;[691,692] name[693,700] .[700,701] name[701,704] ([704,705] name[705,708] .[708,709] name[709,713] ([713,714] )[714,715] )[715,716] ;[716,717] end=718
```

## parses: tree

```
Program[0,718] sourceType="module"
  body[0]: VariableDeclaration[121,134] kind="var"
    declarations: VariableDeclarator[125,133]
      id: Identifier[125,128] name="log"
      init: ArrayExpression[131,133]
  body[1]: FunctionDeclaration[135,198]
    id: Identifier[144,146] name="id"
    params: Identifier[147,152] name="value"
    body: BlockStatement[154,198]
      body[0]: ExpressionStatement[157,181]
        expression: CallExpression[157,180]
          callee: MemberExpression[157,165]
            object: Identifier[157,160] name="log"
            property: Identifier[161,165] name="push"
          arguments: BinaryExpression[166,179] operator="+"
            left: Literal[166,171] value="id " raw="\"id \""
            right: Identifier[174,179] name="value"
      body[1]: ReturnStatement[183,196]
        argument: Identifier[190,195] name="value"
  body[2]: ExpressionStatement[199,294]
    expression: CallExpression[199,293]
      callee: FunctionExpression[200,282]
        params: Identifier[210,216] name="unused"
        body: BlockStatement[218,282]
          body[0]: VariableDeclaration[221,253] kind="const"
            declarations: VariableDeclarator[227,252]
              id: Identifier[227,233] name="result"
              init: CallExpression[236,252]
                callee: MemberExpression[236,244]
                  object: Identifier[236,239] name="log"
                  property: Identifier[240,244] name="push"
                arguments: Literal[245,251] value="body" raw="\"body\""
          body[1]: ExpressionStatement[255,280]
            expression: LogicalExpression[255,279] operator="&&"
              left: Identifier[255,261] name="unused"
              right: MemberExpression[265,279] computed
                object: Identifier[265,271] name="unused"
                property: Identifier[272,278] name="result"
      arguments: CallExpression[284,292]
        callee: Identifier[284,286] name="id"
        arguments: Literal[287,291] raw="null"
  body[3]: ExpressionStatement[295,349]
    expression: CallExpression[295,348]
      callee: FunctionExpression[296,333]
        params[0]: Identifier[306,307] name="a"
        params[1]: Identifier[309,310] name="b"
        body: BlockStatement[312,333]
          body: ExpressionStatement[315,331]
            expression: CallExpression[315,330]
              callee: MemberExpression[315,323]
                object: Identifier[315,318] name="log"
                property: Identifier[319,323] name="push"
              arguments: Literal[324,329] value="two" raw="\"two\""
      arguments[0]: CallExpression[335,340]
        callee: Identifier[335,337] name="id"
        arguments: Literal[338,339] value=1 raw="1"
      arguments[1]: CallExpression[342,347]
        callee: Identifier[342,344] name="id"
        arguments: Literal[345,346] value=2 raw="2"
  body[4]: ExpressionStatement[350,428]
    expression: CallExpression[350,427]
      callee: FunctionExpression[351,419]
        params: Identifier[361,362] name="a"
        body: BlockStatement[364,419]
          body[0]: IfStatement[367,396]
            test: BinaryExpression[371,387] operator=">"
              left: MemberExpression[371,381]
                object: Identifier[371,374] name="log"
                property: Identifier[375,381] name="length"
              right: Literal[384,387] value=100 raw="100"
            consequent: ReturnStatement[389,396]
          body[1]: ExpressionStatement[398,417]
            expression: CallExpression[398,416]
              callee: MemberExpression[398,406]
                object: Identifier[398,401] name="log"
                property: Identifier[402,406] name="push"
              arguments: Literal[407,415] value="tested" raw="\"tested\""
      arguments: CallExpression[421,426]
        callee: Identifier[421,423] name="id"
        arguments: Literal[424,425] value=3 raw="3"
  body[5]: ExpressionStatement[429,481]
    expression: CallExpression[429,480]
      callee: ArrowFunctionExpression[430,472]
        params: Identifier[431,432] name="a"
        body: BlockStatement[437,472]
          body[0]: VariableDeclaration[440,456] kind="const"
            declarations: VariableDeclarator[446,455]
              id: Identifier[446,447] name="r"
              init: CallExpression[450,455]
                callee: Identifier[450,452] name="id"
                arguments: Literal[453,454] value=4 raw="4"
          body[1]: ExpressionStatement[458,470]
            expression: CallExpression[458,469]
              callee: MemberExpression[458,466]
                object: Identifier[458,461] name="log"
                property: Identifier[462,466] name="push"
              arguments: Identifier[467,468] name="r"
      arguments: CallExpression[474,479]
        callee: Identifier[474,476] name="id"
        arguments: Literal[477,478] value=5 raw="5"
  body[6]: ExpressionStatement[482,523]
    expression: CallExpression[482,522]
      callee: FunctionExpression[483,518]
        params: Identifier[493,494] name="a"
        body: BlockStatement[496,518]
          body: ExpressionStatement[499,516]
            expression: CallExpression[499,515]
              callee: MemberExpression[499,507]
                object: Identifier[499,502] name="log"
                property: Identifier[503,507] name="push"
              arguments: Literal[508,514] value="pure" raw="\"pure\""
      arguments: Literal[520,521] value=6 raw="6"
  body[7]: ExpressionStatement[524,620]
    expression: CallExpression[524,619]
      callee: FunctionExpression[525,613]
        params: Identifier[535,536] name="x"
        body: BlockStatement[538,613]
          body[0]: VariableDeclaration[541,593] kind="var"
            declarations[0]: VariableDeclarator[545,559]
              id: Identifier[545,546] name="a"
              init: BinaryExpression[549,559] operator="+"
                left: Literal[549,555] value="GOOD" raw="\"GOOD\""
                right: Identifier[558,559] name="x"
            declarations[1]: VariableDeclarator[563,572]
              id: Identifier[563,564] name="e"
              init: Literal[567,572] value="BAD" raw="\"BAD\""
            declarations[2]: VariableDeclarator[576,583]
              id: Identifier[576,577] name="k"
              init: Literal[580,583] value="!" raw="\"!\""
            declarations[3]: VariableDeclarator[587,592]
              id: Identifier[587,588] name="e"
              init: Identifier[591,592] name="a"
          body[1]: ExpressionStatement[595,611]
            expression: CallExpression[595,610]
              callee: MemberExpression[595,603]
                object: Identifier[595,598] name="log"
                property: Identifier[599,603] name="push"
              arguments: BinaryExpression[604,609] operator="+"
                left: Identifier[604,605] name="e"
                right: Identifier[608,609] name="k"
      arguments: Literal[615,618] value="!" raw="\"!\""
  body[8]: ExpressionStatement[621,692]
    expression: CallExpression[621,691]
      callee: FunctionExpression[622,683]
        params: Identifier[632,633] name="a"
        body: BlockStatement[635,683]
          body[0]: VariableDeclaration[638,649] kind="var"
            declarations: VariableDeclarator[642,648]
              id: Identifier[642,648] name="unused"
          body[1]: ExpressionStatement[651,668]
            expression: CallExpression[651,667]
              callee: MemberExpression[651,659]
                object: Identifier[651,654] name="log"
                property: Identifier[655,659] name="push"
              arguments: Literal[660,666] value="late" raw="\"late\""
          body[2]: ExpressionStatement[670,681]
            expression: AssignmentExpression[670,680] operator="="
              left: Identifier[670,676] name="unused"
              right: Literal[679,680] value=2 raw="2"
      arguments: CallExpression[685,690]
        callee: Identifier[685,687] name="id"
        arguments: Literal[688,689] value=7 raw="7"
  body[9]: ExpressionStatement[693,717]
    expression: CallExpression[693,716]
      callee: MemberExpression[693,704]
        object: Identifier[693,700] name="console"
        property: Identifier[701,704] name="log"
      arguments: CallExpression[705,715]
        callee: MemberExpression[705,713]
          object: Identifier[705,708] name="log"
          property: Identifier[709,713] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function id(value) {
  log.push("id " + value);
  return value;
}
(
  function (unused) {
    const result = log.push("body");
    unused && unused[result];
  }
)(id(null));
(
  function (a, b) {
    log.push("two");
  }
)(id(1), id(2));
(
  function (a) {
    if (log.length > 100) return;
    log.push("tested");
  }
)(id(3));
(
  (a) => {
    const r = id(4);
    log.push(r);
  }
)(id(5));
(
  function (a) {
    log.push("pure");
  }
)(6);
(
  function (x) {
    var a = "GOOD" + x, e = "BAD", k = "!", e = a;
    log.push(e + k);
  }
)("!");
(
  function (a) {
    var unused;
    log.push("late");
    unused = 2;
  }
)(id(7));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function id(value){log.push("id "+value);return value}(function(unused){const result=log.push("body");unused&&unused[result]})(id(null));(function(a,b){log.push("two")})(id(1),id(2));(function(a){if(log.length>100)return;log.push("tested")})(id(3));(a=>{const r=id(4);log.push(r)})(id(5));(function(a){log.push("pure")})(6);(function(x){var a="GOOD"+x,e="BAD",k="!",e=a;log.push(e+k)})("!");(function(a){var unused;log.push("late");unused=2})(id(7));console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function id(value){return log.push("id "+value),value}!function(unused){let result=log.push("body");unused&&unused[result]}(id(null)),id(1),id(2),log.push("two"),id(3),log.length>100||log.push("tested"),(a=>{let r=id(4);log.push(r)})(id(5)),log.push("pure"),log.push("GOOD!!"),function(){log.push("late")}(id(7)),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function id(value){return log.push("id "+value),value}!function(unused){let result=log.push("body");unused&&unused[result]}(id(null)),id(1),id(2),log.push("two"),id(3),log.length>100||log.push("tested"),(a=>{let r=id(4);log.push(r)})(id(5)),log.push("pure"),log.push("GOOD!!"),function(){log.push("late")}(id(7)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A call nothing reads, passing values its function never reads, prints
// what it passes, then what the function runs.
var log = [];
function id(value) {
	log.push("id " + value);
	return value;
}
(function (unused) {
	const result = log.push("body");
	unused && unused[result];
})(id(null));
(function (a, b) {
	log.push("two");
})(id(1), id(2));
(function (a) {
	if (log.length > 100) return;
	log.push("tested");
})(id(3));
((a) => {
	const r = id(4);
	log.push(r);
})(id(5));
(function (a) {
	log.push("pure");
})(6);
(function (x) {
	var a = "GOOD" + x,
		e = "BAD",
		k = "!",
		e = a;
	log.push(e + k);
})("!");
(function (a) {
	var unused;
	log.push("late");
	unused = 2;
})(id(7));
console.log(log.join());

```
