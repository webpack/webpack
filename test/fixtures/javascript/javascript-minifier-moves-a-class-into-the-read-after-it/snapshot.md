## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] name[14,25] ([25,26] name[26,30] )[30,31] {[32,33] name[36,43] .[43,44] name[44,47] ([47,48] string[48,54|49,53]="base" ,[54,55] name[56,60] )[60,61] ;[61,62] }[64,65] name[67,70] ([70,71] )[71,72] {[73,74] name[77,84] .[84,85] name[85,88] ([88,89] string[89,94|90,93]="run" )[94,95] ;[95,96] return[99,105] this[106,110] ;[110,111] }[113,114] }[115,116] const[117,122] name[123,127] =[128,129] name[130,134] =>[135,137] {[138,139] name[141,148] .[148,149] name[149,152] ([152,153] string[153,159|154,158]="note" ,[159,160] name[161,165] )[165,166] ;[166,167] return[169,175] name[176,180] ;[180,181] }[182,183] ;[183,184] ([186,187] ([187,188] )[188,189] =>[190,192] {[193,194] class[196,201] name[202,207] extends[208,215] name[216,220] {[221,222] name[225,231] name[232,236] =[237,238] name[239,243] ([243,244] string[244,251|245,250]="first" )[251,252] ;[252,253] name[256,259] ([259,260] )[260,261] {[262,263] return[267,273] num[274,275] ;[275,276] }[279,280] }[282,283] new[285,288] name[289,294] ([294,295] string[295,298|296,297]="a" )[298,299] .[299,300] name[300,303] ([303,304] )[304,305] ;[305,306] }[307,308] )[308,309] ([309,310] )[310,311] ;[311,312] ([313,314] ([314,315] )[315,316] =>[317,319] {[320,321] class[323,328] name[329,335] extends[336,343] name[344,348] ([348,349] string[349,357|350,356]="second" )[357,358] {[359,360] }[360,361] name[363,370] .[370,371] name[371,374] ([374,375] new[375,378] name[379,385] ([385,386] string[386,389|387,388]="b" )[389,390] instanceof[391,401] name[402,406] )[406,407] ;[407,408] }[409,410] )[410,411] ([411,412] )[412,413] ;[413,414] comment[415,467|417,467|415,417]// ([468,469] ([469,470] )[470,471] =>[472,474] {[475,476] class[478,483] name[484,489] extends[490,497] name[498,502] ([502,503] string[503,510|504,509]="third" )[510,511] {[512,513] }[513,514] name[516,523] .[523,524] name[524,527] ([527,528] name[528,532] ([532,533] string[533,543|534,542]="argument" )[543,544] ==/!=/===/!==[545,548] name[549,553] ,[553,554] new[555,558] name[559,564] ([564,565] string[565,568|566,567]="c" )[568,569] instanceof[570,580] name[581,585] )[585,586] ;[586,587] }[588,589] )[589,590] ([590,591] )[591,592] ;[592,593] comment[594,640|596,640|594,596]// ([641,642] ([642,643] )[643,644] =>[645,647] {[648,649] class[651,656] name[657,663] extends[664,671] name[672,676] {[677,678] name[681,687] name[688,692] =[693,694] name[695,699] ([699,700] string[700,708|701,707]="fourth" )[708,709] ;[709,710] name[713,719] name[720,722] ([722,723] )[723,724] {[725,726] name[730,737] .[737,738] name[738,741] ([741,742] string[742,746|743,745]="go" )[746,747] ;[747,748] }[751,752] }[754,755] name[757,763] .[763,764] name[764,766] ([766,767] )[767,768] ;[768,769] }[770,771] )[771,772] ([772,773] )[773,774] ;[774,775] end=776
```

## parses: tree

```
Program[0,776] sourceType="module"
  body[0]: ClassDeclaration[0,116]
    id: Identifier[6,10] name="Base"
    body: ClassBody[11,116]
      body[0]: MethodDefinition[14,65] kind="constructor"
        key: Identifier[14,25] name="constructor"
        value: FunctionExpression[25,65]
          params: Identifier[26,30] name="name"
          body: BlockStatement[32,65]
            body: ExpressionStatement[36,62]
              expression: CallExpression[36,61]
                callee: MemberExpression[36,47]
                  object: Identifier[36,43] name="console"
                  property: Identifier[44,47] name="log"
                arguments[0]: Literal[48,54] value="base" raw="\"base\""
                arguments[1]: Identifier[56,60] name="name"
      body[1]: MethodDefinition[67,114] kind="method"
        key: Identifier[67,70] name="run"
        value: FunctionExpression[70,114]
          body: BlockStatement[73,114]
            body[0]: ExpressionStatement[77,96]
              expression: CallExpression[77,95]
                callee: MemberExpression[77,88]
                  object: Identifier[77,84] name="console"
                  property: Identifier[85,88] name="log"
                arguments: Literal[89,94] value="run" raw="\"run\""
            body[1]: ReturnStatement[99,111]
              argument: ThisExpression[106,110]
  body[1]: VariableDeclaration[117,184] kind="const"
    declarations: VariableDeclarator[123,183]
      id: Identifier[123,127] name="note"
      init: ArrowFunctionExpression[130,183]
        params: Identifier[130,134] name="name"
        body: BlockStatement[138,183]
          body[0]: ExpressionStatement[141,167]
            expression: CallExpression[141,166]
              callee: MemberExpression[141,152]
                object: Identifier[141,148] name="console"
                property: Identifier[149,152] name="log"
              arguments[0]: Literal[153,159] value="note" raw="\"note\""
              arguments[1]: Identifier[161,165] name="name"
          body[1]: ReturnStatement[169,181]
            argument: Identifier[176,180] name="Base"
  body[2]: ExpressionStatement[186,312]
    expression: CallExpression[186,311]
      callee: ArrowFunctionExpression[187,308]
        body: BlockStatement[193,308]
          body[0]: ClassDeclaration[196,283]
            id: Identifier[202,207] name="First"
            superClass: Identifier[216,220] name="Base"
            body: ClassBody[221,283]
              body[0]: PropertyDefinition[225,253] static
                key: Identifier[232,236] name="mark"
                value: CallExpression[239,252]
                  callee: Identifier[239,243] name="note"
                  arguments: Literal[244,251] value="first" raw="\"first\""
              body[1]: MethodDefinition[256,280] kind="method"
                key: Identifier[256,259] name="own"
                value: FunctionExpression[259,280]
                  body: BlockStatement[262,280]
                    body: ReturnStatement[267,276]
                      argument: Literal[274,275] value=1 raw="1"
          body[1]: ExpressionStatement[285,306]
            expression: CallExpression[285,305]
              callee: MemberExpression[285,303]
                object: NewExpression[285,299]
                  callee: Identifier[289,294] name="First"
                  arguments: Literal[295,298] value="a" raw="\"a\""
                property: Identifier[300,303] name="run"
  body[3]: ExpressionStatement[313,414]
    expression: CallExpression[313,413]
      callee: ArrowFunctionExpression[314,410]
        body: BlockStatement[320,410]
          body[0]: ClassDeclaration[323,361]
            id: Identifier[329,335] name="Second"
            superClass: CallExpression[344,358]
              callee: Identifier[344,348] name="note"
              arguments: Literal[349,357] value="second" raw="\"second\""
            body: ClassBody[359,361]
          body[1]: ExpressionStatement[363,408]
            expression: CallExpression[363,407]
              callee: MemberExpression[363,374]
                object: Identifier[363,370] name="console"
                property: Identifier[371,374] name="log"
              arguments: BinaryExpression[375,406] operator="instanceof"
                left: NewExpression[375,390]
                  callee: Identifier[379,385] name="Second"
                  arguments: Literal[386,389] value="b" raw="\"b\""
                right: Identifier[402,406] name="Base"
  body[4]: ExpressionStatement[468,593]
    expression: CallExpression[468,592]
      callee: ArrowFunctionExpression[469,589]
        body: BlockStatement[475,589]
          body[0]: ClassDeclaration[478,514]
            id: Identifier[484,489] name="Third"
            superClass: CallExpression[498,511]
              callee: Identifier[498,502] name="note"
              arguments: Literal[503,510] value="third" raw="\"third\""
            body: ClassBody[512,514]
          body[1]: ExpressionStatement[516,587]
            expression: CallExpression[516,586]
              callee: MemberExpression[516,527]
                object: Identifier[516,523] name="console"
                property: Identifier[524,527] name="log"
              arguments[0]: BinaryExpression[528,553] operator="==="
                left: CallExpression[528,544]
                  callee: Identifier[528,532] name="note"
                  arguments: Literal[533,543] value="argument" raw="\"argument\""
                right: Identifier[549,553] name="Base"
              arguments[1]: BinaryExpression[555,585] operator="instanceof"
                left: NewExpression[555,569]
                  callee: Identifier[559,564] name="Third"
                  arguments: Literal[565,568] value="c" raw="\"c\""
                right: Identifier[581,585] name="Base"
  body[5]: ExpressionStatement[641,775]
    expression: CallExpression[641,774]
      callee: ArrowFunctionExpression[642,771]
        body: BlockStatement[648,771]
          body[0]: ClassDeclaration[651,755]
            id: Identifier[657,663] name="Fourth"
            superClass: Identifier[672,676] name="Base"
            body: ClassBody[677,755]
              body[0]: PropertyDefinition[681,710] static
                key: Identifier[688,692] name="mark"
                value: CallExpression[695,709]
                  callee: Identifier[695,699] name="note"
                  arguments: Literal[700,708] value="fourth" raw="\"fourth\""
              body[1]: MethodDefinition[713,752] static kind="method"
                key: Identifier[720,722] name="go"
                value: FunctionExpression[722,752]
                  body: BlockStatement[725,752]
                    body: ExpressionStatement[730,748]
                      expression: CallExpression[730,747]
                        callee: MemberExpression[730,741]
                          object: Identifier[730,737] name="console"
                          property: Identifier[738,741] name="log"
                        arguments: Literal[742,746] value="go" raw="\"go\""
          body[1]: ExpressionStatement[757,769]
            expression: CallExpression[757,768]
              callee: MemberExpression[757,766]
                object: Identifier[757,763] name="Fourth"
                property: Identifier[764,766] name="go"
```

## prints {"mode":"beautify"}: code

```
class Base {
  constructor(name) {
    console.log("base", name);
  }
  run() {
    console.log("run");
    return this;
  }
}
const note = (name) => {
  console.log("note", name);
  return Base;
};

(
  () => {
    class First extends Base {
      static mark=note("first");
      own() {
        return 1;
      }
    }
    new First("a").run();
  }
)();
(
  () => {
    class Second extends(note("second")){}
    console.log(new Second("b") instanceof Base);
  }
)();
(
  () => {
    class Third extends(note("third")){}
    console.log(note("argument") === Base, new Third("c") instanceof Base);
  }
)();
(
  () => {
    class Fourth extends Base {
      static mark=note("fourth");
      static go() {
        console.log("go");
      }
    }
    Fourth.go();
  }
)();
```

## prints {"mode":"minify"}: code

```
class Base{constructor(name){console.log("base",name)}run(){console.log("run");return this}}const note=name=>{console.log("note",name);return Base};(()=>{class First extends Base{static mark=note("first");own(){return 1}}new First("a").run()})();(()=>{class Second extends(note("second")){}console.log(new Second("b")instanceof Base)})();(()=>{class Third extends(note("third")){}console.log(note("argument")===Base,new Third("c")instanceof Base)})();(()=>{class Fourth extends Base{static mark=note("fourth");static go(){console.log("go")}}Fourth.go()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class Base{constructor(name){console.log("base",name)}run(){return console.log("run"),this}}const note=name=>(console.log("note",name),Base);new class extends Base{static mark=note("first");own(){return 1}}("a").run();{class Second extends(note("second")){}console.log(new Second("b")instanceof Base)}{class Third extends(note("third")){}console.log(note("argument")===Base,new Third("c")instanceof Base)}(class extends Base{static mark=note("fourth");static go(){console.log("go")}}).go();
```

## prints {"mode":"minify","ecma":2022,"compress":{"passes":2},"mangle":true}: code

```
class Base{constructor(s){console.log(`base`,s)}run(){return console.log(`run`),this}}const note=s=>(console.log(`note`,s),Base);new class extends Base{static mark=note(`first`);own(){return 1}}(`a`).run();{class s extends(note(`second`)){}console.log(new s(`b`)instanceof Base)}{class s extends(note(`third`)){}console.log(note(`argument`)===Base,new s(`c`)instanceof Base)}(class extends Base{static mark=note(`fourth`);static go(){console.log(`go`)}}).go();
```

## prints {"mode":"copy"}: code

```
class Base {
	constructor(name) {
		console.log("base", name);
	}
	run() {
		console.log("run");
		return this;
	}
}
const note = name => {
	console.log("note", name);
	return Base;
};

(() => {
	class First extends Base {
		static mark = note("first");
		own() {
			return 1;
		}
	}
	new First("a").run();
})();
(() => {
	class Second extends note("second") {}
	console.log(new Second("b") instanceof Base);
})();
// What runs before the read stays before the class.
(() => {
	class Third extends note("third") {}
	console.log(note("argument") === Base, new Third("c") instanceof Base);
})();
// A static call reads the class itself first.
(() => {
	class Fourth extends Base {
		static mark = note("fourth");
		static go() {
			console.log("go");
		}
	}
	Fourth.go();
})();

```
