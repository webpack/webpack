## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[31,34] .[34,35] name[35,39] ([39,40] name[40,41] )[41,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] function[57,65] name[66,72] ([72,73] )[73,74] {[75,76] var[78,81] name[82,83] =[84,85] string[86,92|87,91]="FAIL" ;[92,93] try[95,98] {[99,100] class[103,108] name[109,110] {[111,112] name[116,122] name[123,124] =[125,126] name[127,128] ([128,129] num[129,130] )[130,131] ;[131,132] name[136,142] name[143,144] =[145,146] name[147,148] ([148,149] name[149,155] .[155,156] name[156,163] ([163,164] )[164,165] )[165,166] ;[166,167] }[170,171] }[173,174] catch[175,180] ([181,182] name[182,183] )[183,184] {[185,186] name[189,190] =[191,192] string[193,199|194,198]="PASS" ;[199,200] }[202,203] return[205,211] name[212,213] ;[213,214] }[215,216] function[217,225] name[226,234] ([234,235] )[235,236] {[237,238] var[240,243] name[244,245] =[246,247] string[248,254|249,253]="FAIL" ,[254,255] name[258,259] =[260,261] num[262,263] ;[263,264] class[266,271] name[272,273] {[274,275] name[278,284] name[285,286] =[287,288] ([289,290] name[290,291] =[292,293] string[294,300|295,299]="PASS" )[300,301] ;[301,302] name[305,311] name[312,313] =[314,315] name[316,317] ++/--[317,319] ;[319,320] }[322,323] return[325,331] name[332,333] +/-[334,335] name[336,337] ;[337,338] }[339,340] function[341,349] name[350,354] ([354,355] )[355,356] {[357,358] class[360,365] name[366,367] {[368,369] name[372,378] name[379,380] =[381,382] ([383,384] name[384,398] =[399,400] num[401,402] )[402,403] ;[403,404] name[407,413] name[414,415] =[416,417] function[418,426] ([427,428] )[428,429] {[430,431] return[435,441] this[442,446] ;[446,447] }[450,451] .[451,452] name[452,456] ([456,457] )[457,458] ;[458,459] }[461,462] return[464,470] typeof[471,477] name[478,492] ;[492,493] }[494,495] function[496,504] name[505,511] ([511,512] name[512,513] )[513,514] {[515,516] class[518,523] name[524,525] {[526,527] name[530,536] name[537,538] =[539,540] string[541,544|542,543]="X" ;[544,545] name[548,554] name[555,556] =[557,558] class[559,564] extends[565,572] this[573,577] {[578,579] }[579,580] ;[580,581] }[583,584] return[586,592] name[593,596] .[596,597] name[597,601] ([601,602] name[602,603] )[603,604] ;[604,605] }[606,607] comment[608,675|610,675|608,610]// var[676,679] name[680,683] ;[683,684] try[685,688] {[689,690] class[692,697] name[698,699] {[700,701] [[704,705] ([705,706] name[706,709] =[710,711] num[712,713] )[713,714] ][714,715] ([715,716] )[716,717] {[718,719] }[719,720] }[722,723] }[724,725] catch[726,731] ([732,733] name[733,734] )[734,735] {[736,737] name[739,746] .[746,747] name[747,750] ([750,751] name[751,752] .[752,753] name[753,757] )[757,758] ;[758,759] }[760,761] name[762,769] .[769,770] name[770,773] ([773,774] name[774,777] )[777,778] ;[778,779] name[780,787] .[787,788] name[788,791] ([791,792] name[792,798] ([798,799] )[799,800] ,[800,801] name[802,810] ([810,811] )[811,812] ,[812,813] name[814,818] ([818,819] )[819,820] ,[820,821] name[822,828] ([828,829] num[829,830] )[830,831] ,[831,832] name[833,836] .[836,837] name[837,841] ([841,842] )[842,843] )[843,844] ;[844,845] name[846,853] .[853,854] name[854,857] ([857,858] name[858,864] ([864,865] )[865,866] ,[866,867] name[868,876] ([876,877] )[877,878] ,[878,879] name[880,886] ([886,887] num[887,888] )[888,889] ,[889,890] name[891,894] .[894,895] name[895,899] ([899,900] )[900,901] )[901,902] ;[902,903] end=904
```

## parses: tree

```
Program[0,904] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="n"
    body: BlockStatement[28,56]
      body[0]: ExpressionStatement[31,43]
        expression: CallExpression[31,42]
          callee: MemberExpression[31,39]
            object: Identifier[31,34] name="log"
            property: Identifier[35,39] name="push"
          arguments: Identifier[40,41] name="n"
      body[1]: ReturnStatement[45,54]
        argument: Identifier[52,53] name="n"
  body[2]: FunctionDeclaration[57,216]
    id: Identifier[66,72] name="thrown"
    body: BlockStatement[75,216]
      body[0]: VariableDeclaration[78,93] kind="var"
        declarations: VariableDeclarator[82,92]
          id: Identifier[82,83] name="x"
          init: Literal[86,92] value="FAIL" raw="\"FAIL\""
      body[1]: TryStatement[95,203]
        block: BlockStatement[99,174]
          body: ClassDeclaration[103,171]
            id: Identifier[109,110] name="X"
            body: ClassBody[111,171]
              body[0]: PropertyDefinition[116,132] static
                key: Identifier[123,124] name="a"
                value: CallExpression[127,131]
                  callee: Identifier[127,128] name="f"
                  arguments: Literal[129,130] value=1 raw="1"
              body[1]: PropertyDefinition[136,167] static
                key: Identifier[143,144] name="b"
                value: CallExpression[147,166]
                  callee: Identifier[147,148] name="f"
                  arguments: CallExpression[149,165]
                    callee: MemberExpression[149,163]
                      object: Identifier[149,155] name="thrown"
                      property: Identifier[156,163] name="missing"
        handler: CatchClause[175,203]
          param: Identifier[182,183] name="e"
          body: BlockStatement[185,203]
            body: ExpressionStatement[189,200]
              expression: AssignmentExpression[189,199] operator="="
                left: Identifier[189,190] name="x"
                right: Literal[193,199] value="PASS" raw="\"PASS\""
      body[2]: ReturnStatement[205,214]
        argument: Identifier[212,213] name="x"
  body[3]: FunctionDeclaration[217,340]
    id: Identifier[226,234] name="assigned"
    body: BlockStatement[237,340]
      body[0]: VariableDeclaration[240,264] kind="var"
        declarations[0]: VariableDeclarator[244,254]
          id: Identifier[244,245] name="x"
          init: Literal[248,254] value="FAIL" raw="\"FAIL\""
        declarations[1]: VariableDeclarator[258,263]
          id: Identifier[258,259] name="y"
          init: Literal[262,263] value=0 raw="0"
      body[1]: ClassDeclaration[266,323]
        id: Identifier[272,273] name="X"
        body: ClassBody[274,323]
          body[0]: PropertyDefinition[278,302] static
            key: Identifier[285,286] name="a"
            value: AssignmentExpression[290,300] operator="="
              left: Identifier[290,291] name="x"
              right: Literal[294,300] value="PASS" raw="\"PASS\""
          body[1]: PropertyDefinition[305,320] static
            key: Identifier[312,313] name="b"
            value: UpdateExpression[316,319] operator="++"
              argument: Identifier[316,317] name="y"
      body[2]: ReturnStatement[325,338]
        argument: BinaryExpression[332,337] operator="+"
          left: Identifier[332,333] name="x"
          right: Identifier[336,337] name="y"
  body[4]: FunctionDeclaration[341,495]
    id: Identifier[350,354] name="kept"
    body: BlockStatement[357,495]
      body[0]: ClassDeclaration[360,462]
        id: Identifier[366,367] name="X"
        body: ClassBody[368,462]
          body[0]: PropertyDefinition[372,404] static
            key: Identifier[379,380] name="a"
            value: AssignmentExpression[384,402] operator="="
              left: Identifier[384,398] name="undeclaredName"
              right: Literal[401,402] value=1 raw="1"
          body[1]: PropertyDefinition[407,459] static
            key: Identifier[414,415] name="b"
            value: CallExpression[418,458]
              callee: MemberExpression[418,456]
                object: FunctionExpression[418,451]
                  body: BlockStatement[430,451]
                    body: ReturnStatement[435,447]
                      argument: ThisExpression[442,446]
                property: Identifier[452,456] name="call"
      body[1]: ReturnStatement[464,493]
        argument: UnaryExpression[471,492] prefix operator="typeof"
          argument: Identifier[478,492] name="undeclaredName"
  body[5]: FunctionDeclaration[496,607]
    id: Identifier[505,511] name="nested"
    params: Identifier[512,513] name="n"
    body: BlockStatement[515,607]
      body[0]: ClassDeclaration[518,584]
        id: Identifier[524,525] name="X"
        body: ClassBody[526,584]
          body[0]: PropertyDefinition[530,545] static
            key: Identifier[537,538] name="a"
            value: Literal[541,544] value="X" raw="\"X\""
          body[1]: PropertyDefinition[548,581] static
            key: Identifier[555,556] name="Y"
            value: ClassExpression[559,580]
              superClass: ThisExpression[573,577]
              body: ClassBody[578,580]
      body[1]: ReturnStatement[586,605]
        argument: CallExpression[593,604]
          callee: MemberExpression[593,601]
            object: Identifier[593,596] name="log"
            property: Identifier[597,601] name="push"
          arguments: Identifier[602,603] name="n"
  body[6]: VariableDeclaration[676,684] kind="var"
    declarations: VariableDeclarator[680,683]
      id: Identifier[680,683] name="NaN"
  body[7]: TryStatement[685,761]
    block: BlockStatement[689,725]
      body: ClassDeclaration[692,723]
        id: Identifier[698,699] name="C"
        body: ClassBody[700,723]
          body: MethodDefinition[704,720] computed kind="method"
            key: AssignmentExpression[706,713] operator="="
              left: Identifier[706,709] name="NaN"
              right: Literal[712,713] value=1 raw="1"
            value: FunctionExpression[715,720]
              body: BlockStatement[718,720]
    handler: CatchClause[726,761]
      param: Identifier[733,734] name="e"
      body: BlockStatement[736,761]
        body: ExpressionStatement[739,759]
          expression: CallExpression[739,758]
            callee: MemberExpression[739,750]
              object: Identifier[739,746] name="console"
              property: Identifier[747,750] name="log"
            arguments: MemberExpression[751,757]
              object: Identifier[751,752] name="e"
              property: Identifier[753,757] name="name"
  body[8]: ExpressionStatement[762,779]
    expression: CallExpression[762,778]
      callee: MemberExpression[762,773]
        object: Identifier[762,769] name="console"
        property: Identifier[770,773] name="log"
      arguments: Identifier[774,777] name="NaN"
  body[9]: ExpressionStatement[780,845]
    expression: CallExpression[780,844]
      callee: MemberExpression[780,791]
        object: Identifier[780,787] name="console"
        property: Identifier[788,791] name="log"
      arguments[0]: CallExpression[792,800]
        callee: Identifier[792,798] name="thrown"
      arguments[1]: CallExpression[802,812]
        callee: Identifier[802,810] name="assigned"
      arguments[2]: CallExpression[814,820]
        callee: Identifier[814,818] name="kept"
      arguments[3]: CallExpression[822,831]
        callee: Identifier[822,828] name="nested"
        arguments: Literal[829,830] value=1 raw="1"
      arguments[4]: CallExpression[833,843]
        callee: MemberExpression[833,841]
          object: Identifier[833,836] name="log"
          property: Identifier[837,841] name="join"
  body[10]: ExpressionStatement[846,903]
    expression: CallExpression[846,902]
      callee: MemberExpression[846,857]
        object: Identifier[846,853] name="console"
        property: Identifier[854,857] name="log"
      arguments[0]: CallExpression[858,866]
        callee: Identifier[858,864] name="thrown"
      arguments[1]: CallExpression[868,878]
        callee: Identifier[868,876] name="assigned"
      arguments[2]: CallExpression[880,889]
        callee: Identifier[880,886] name="nested"
        arguments: Literal[887,888] value=2 raw="2"
      arguments[3]: CallExpression[891,901]
        callee: MemberExpression[891,899]
          object: Identifier[891,894] name="log"
          property: Identifier[895,899] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(n) {
  log.push(n);
  return n;
}
function thrown() {
  var x = "FAIL";
  try {
    class X {
      static a=f(1);
      static b=f(thrown.missing());
    }
  } catch (e) {
    x = "PASS";
  }
  return x;
}
function assigned() {
  var x = "FAIL", y = 0;
  class X {
    static a=x = "PASS";
    static b=y++;
  }
  return x + y;
}
function kept() {
  class X {
    static a=undeclaredName = 1;
    static b=function () {
      return this;
    }.call();
  }
  return typeof undeclaredName;
}
function nested(n) {
  class X {
    static a="X";
    static Y=class extends(this){};
  }
  return log.push(n);
}
var NaN;
try {
  class C {
    [NaN = 1]() {}
  }
} catch (e) {
  console.log(e.name);
}
console.log(NaN);
console.log(thrown(), assigned(), kept(), nested(1), log.join());
console.log(thrown(), assigned(), nested(2), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(n){log.push(n);return n}function thrown(){var x="FAIL";try{class X{static a=f(1);static b=f(thrown.missing())}}catch(e){x="PASS"}return x}function assigned(){var x="FAIL",y=0;class X{static a=x="PASS";static b=y++}return x+y}function kept(){class X{static a=undeclaredName=1;static b=function(){return this}.call()}return typeof undeclaredName}function nested(n){class X{static a="X";static Y=class extends(this){}}return log.push(n)}var NaN;try{class C{[NaN=1](){}}}catch(e){console.log(e.name)}console.log(NaN);console.log(thrown(),assigned(),kept(),nested(1),log.join());console.log(thrown(),assigned(),nested(2),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[],NaN;function f(n){return log.push(n),n}function thrown(){var x="FAIL";try{f(1),f(thrown.missing())}catch(e){x="PASS"}return x}function assigned(){var x="FAIL",y=0;return x="PASS",y++,x+y}function nested(n){return log.push(n)}try{class C{[NaN=1](){}}}catch(e){console.log(e.name)}console.log(NaN),console.log(thrown(),assigned(),function(){class X{static a=undeclaredName=1;static b=function(){return this}.call()}return typeof undeclaredName}(),nested(1),log.join()),console.log(thrown(),assigned(),nested(2),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],NaN;function f(n){return log.push(n),n}function thrown(){var x="FAIL";try{f(1),f(thrown.missing())}catch(e){x="PASS"}return x}function assigned(){var x="FAIL",y=0;return x="PASS",y++,x+y}function kept(){class X{static a=undeclaredName=1;static b=function(){return this}.call()}return typeof undeclaredName}function nested(n){return log.push(n)}try{class C{[NaN=1](){}}}catch(e){console.log(e.name)}console.log(NaN),console.log(thrown(),assigned(),kept(),nested(1),log.join()),console.log(thrown(),assigned(),nested(2),log.join());
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":{"keep_fnames":true}}: code

```
var log=[],NaN;function f(t){return log.push(t),t}function thrown(){var t="FAIL";try{f(1),f(thrown.missing())}catch(n){t="PASS"}return t}function assigned(){var t="FAIL",n=0;return t="PASS",n++,t+n}function kept(){class t{static a=undeclaredName=1;static b=function(){return this}.call()}return typeof undeclaredName}function nested(t){return log.push(t)}try{class t{[NaN=1](){}}}catch(t){console.log(t.name)}console.log(NaN),console.log(thrown(),assigned(),kept(),nested(1),log.join()),console.log(thrown(),assigned(),nested(2),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(n) {
	log.push(n);
	return n;
}
function thrown() {
	var x = "FAIL";
	try {
		class X {
			static a = f(1);
			static b = f(thrown.missing());
		}
	} catch (e) {
		x = "PASS";
	}
	return x;
}
function assigned() {
	var x = "FAIL",
		y = 0;
	class X {
		static a = (x = "PASS");
		static b = y++;
	}
	return x + y;
}
function kept() {
	class X {
		static a = (undeclaredName = 1);
		static b = function () {
			return this;
		}.call();
	}
	return typeof undeclaredName;
}
function nested(n) {
	class X {
		static a = "X";
		static Y = class extends this {};
	}
	return log.push(n);
}
// A class body is strict: setting a read-only global there throws.
var NaN;
try {
	class C {
		[(NaN = 1)]() {}
	}
} catch (e) {
	console.log(e.name);
}
console.log(NaN);
console.log(thrown(), assigned(), kept(), nested(1), log.join());
console.log(thrown(), assigned(), nested(2), log.join());

```
