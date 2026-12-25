## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,137|75,137|73,75]// class[138,143] name[144,150] {[151,152] }[152,153] const[154,159] name[160,163] =[164,165] [[166,167] ][167,168] ;[168,169] const[170,175] name[176,180] =[181,182] ([183,184] name[184,189] )[189,190] =>[191,193] {[194,195] name[197,200] .[200,201] name[201,205] ([205,206] name[206,211] )[211,212] ;[212,213] return[215,221] {[222,223] name[224,229] }[230,231] ;[231,232] }[233,234] ;[234,235] ([236,237] function[237,245] ([246,247] )[247,248] {[249,250] ([252,253] function[253,261] ([262,263] )[263,264] {[265,266] }[266,267] )[267,268] ([268,269] name[269,275] )[275,276] ;[276,277] name[279,283] ([283,284] string[284,299|285,298]="after a class" )[299,300] ;[300,301] }[302,303] )[303,304] ([304,305] )[305,306] ;[306,307] const[308,313] name[314,319] =[320,321] ([322,323] )[323,324] =>[325,327] {[328,329] }[329,330] ;[330,331] ([332,333] ([333,334] )[334,335] =>[336,338] {[339,340] ([342,343] ([343,344] )[344,345] =>[346,348] {[349,350] }[350,351] )[351,352] ([352,353] name[353,358] )[358,359] ;[359,360] const[362,367] name[368,372] =[373,374] name[375,379] ([379,380] string[380,398|381,397]="after a function" )[398,399] ;[399,400] return[402,408] ([409,410] )[410,411] =>[412,414] name[415,419] ;[419,420] }[421,422] )[422,423] ([423,424] )[424,425] ;[425,426] ([427,428] ([428,429] )[429,430] =>[431,433] {[434,435] ([437,438] ([438,439] )[439,440] =>[441,443] {[444,445] class[448,453] name[454,460] {[461,462] name[466,472] {[473,474] ([479,480] ([480,481] )[481,482] =>[483,485] {[486,487] const[493,498] name[499,505] =[506,507] num[508,509] ;[509,510] }[515,516] )[516,517] ([517,518] )[518,519] ;[519,520] }[524,525] }[528,529] return[532,538] {[539,540] ...[541,544] name[544,548] ([548,549] string[549,571|550,570]="after a static block" )[571,572] }[573,574] ;[574,575] }[577,578] )[578,579] ([579,580] )[580,581] ;[581,582] }[583,584] )[584,585] ([585,586] )[586,587] ;[587,588] ([589,590] ([590,591] )[591,592] =>[593,595] {[596,597] const[599,604] name[605,611] =[612,613] num[614,615] ;[615,616] name[618,622] ([622,623] string[623,641|624,640]="after a constant" )[641,642] ;[642,643] return[645,651] name[652,658] ;[658,659] }[660,661] )[661,662] ([662,663] )[663,664] ;[664,665] name[666,673] .[673,674] name[674,677] ([677,678] name[678,681] .[681,682] name[682,686] ([686,687] )[687,688] )[688,689] ;[689,690] end=691
```

## parses: tree

```
Program[0,691] sourceType="module"
  body[0]: ClassDeclaration[138,153]
    id: Identifier[144,150] name="Passed"
    body: ClassBody[151,153]
  body[1]: VariableDeclaration[154,169] kind="const"
    declarations: VariableDeclarator[160,168]
      id: Identifier[160,163] name="log"
      init: ArrayExpression[166,168]
  body[2]: VariableDeclaration[170,235] kind="const"
    declarations: VariableDeclarator[176,234]
      id: Identifier[176,180] name="note"
      init: ArrowFunctionExpression[183,234]
        params: Identifier[184,189] name="value"
        body: BlockStatement[194,234]
          body[0]: ExpressionStatement[197,213]
            expression: CallExpression[197,212]
              callee: MemberExpression[197,205]
                object: Identifier[197,200] name="log"
                property: Identifier[201,205] name="push"
              arguments: Identifier[206,211] name="value"
          body[1]: ReturnStatement[215,232]
            argument: ObjectExpression[222,231]
              properties: Property[224,229] shorthand kind="init"
                key: Identifier[224,229] name="value"
                value: Identifier[224,229] name="value"
  body[3]: ExpressionStatement[236,307]
    expression: CallExpression[236,306]
      callee: FunctionExpression[237,303]
        body: BlockStatement[249,303]
          body[0]: ExpressionStatement[252,277]
            expression: CallExpression[252,276]
              callee: FunctionExpression[253,267]
                body: BlockStatement[265,267]
              arguments: Identifier[269,275] name="Passed"
          body[1]: ExpressionStatement[279,301]
            expression: CallExpression[279,300]
              callee: Identifier[279,283] name="note"
              arguments: Literal[284,299] value="after a class" raw="\"after a class\""
  body[4]: VariableDeclaration[308,331] kind="const"
    declarations: VariableDeclarator[314,330]
      id: Identifier[314,319] name="empty"
      init: ArrowFunctionExpression[322,330]
        body: BlockStatement[328,330]
  body[5]: ExpressionStatement[332,426]
    expression: CallExpression[332,425]
      callee: ArrowFunctionExpression[333,422]
        body: BlockStatement[339,422]
          body[0]: ExpressionStatement[342,360]
            expression: CallExpression[342,359]
              callee: ArrowFunctionExpression[343,351]
                body: BlockStatement[349,351]
              arguments: Identifier[353,358] name="empty"
          body[1]: VariableDeclaration[362,400] kind="const"
            declarations: VariableDeclarator[368,399]
              id: Identifier[368,372] name="kept"
              init: CallExpression[375,399]
                callee: Identifier[375,379] name="note"
                arguments: Literal[380,398] value="after a function" raw="\"after a function\""
          body[2]: ReturnStatement[402,420]
            argument: ArrowFunctionExpression[409,419] expression
              body: Identifier[415,419] name="kept"
  body[6]: ExpressionStatement[427,588]
    expression: CallExpression[427,587]
      callee: ArrowFunctionExpression[428,584]
        body: BlockStatement[434,584]
          body: ExpressionStatement[437,582]
            expression: CallExpression[437,581]
              callee: ArrowFunctionExpression[438,578]
                body: BlockStatement[444,578]
                  body[0]: ClassDeclaration[448,529]
                    id: Identifier[454,460] name="Unread"
                    body: ClassBody[461,529]
                      body: StaticBlock[466,525]
                        body: ExpressionStatement[479,520]
                          expression: CallExpression[479,519]
                            callee: ArrowFunctionExpression[480,516]
                              body: BlockStatement[486,516]
                                body: VariableDeclaration[493,510] kind="const"
                                  declarations: VariableDeclarator[499,509]
                                    id: Identifier[499,505] name="unread"
                                    init: Literal[508,509] value=0 raw="0"
                  body[1]: ReturnStatement[532,575]
                    argument: ObjectExpression[539,574]
                      properties: SpreadElement[541,572]
                        argument: CallExpression[544,572]
                          callee: Identifier[544,548] name="note"
                          arguments: Literal[549,571] value="after a static block" raw="\"after a static block\""
  body[7]: ExpressionStatement[589,665]
    expression: CallExpression[589,664]
      callee: ArrowFunctionExpression[590,661]
        body: BlockStatement[596,661]
          body[0]: VariableDeclaration[599,616] kind="const"
            declarations: VariableDeclarator[605,615]
              id: Identifier[605,611] name="unread"
              init: Literal[614,615] value=0 raw="0"
          body[1]: ExpressionStatement[618,643]
            expression: CallExpression[618,642]
              callee: Identifier[618,622] name="note"
              arguments: Literal[623,641] value="after a constant" raw="\"after a constant\""
          body[2]: ReturnStatement[645,659]
            argument: Identifier[652,658] name="unread"
  body[8]: ExpressionStatement[666,690]
    expression: CallExpression[666,689]
      callee: MemberExpression[666,677]
        object: Identifier[666,673] name="console"
        property: Identifier[674,677] name="log"
      arguments: CallExpression[678,688]
        callee: MemberExpression[678,686]
          object: Identifier[678,681] name="log"
          property: Identifier[682,686] name="join"
```

## prints {"mode":"beautify"}: code

```
class Passed {}
const log = [];
const note = (value) => {
  log.push(value);
  return { value: value };
};
(
  function () {
    (function () {})(Passed);
    note("after a class");
  }
)();
const empty = () => {};
(
  () => {
    (() => {})(empty);
    const kept = note("after a function");
    return () => kept;
  }
)();
(
  () => {
    (
      () => {
        class Unread {
          static {
            (
              () => {
                const unread = 0;
              }
            )();
          }
        }
        return { ...note("after a static block") };
      }
    )();
  }
)();
(
  () => {
    const unread = 0;
    note("after a constant");
    return unread;
  }
)();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
class Passed{}const log=[];const note=value=>{log.push(value);return{value:value}};(function(){(function(){})(Passed);note("after a class")})();const empty=()=>{};(()=>{(()=>{})(empty);const kept=note("after a function");return()=>kept})();(()=>{(()=>{class Unread{static{(()=>{const unread=0})()}}return{...note("after a static block")}})()})();(()=>{const unread=0;note("after a constant");return unread})();console.log(log.join());
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
class t{}let n=[],a=t=>(n.push(t),{value:t});a(`after a class`);{let t=a(`after a function`)}(()=>{!class{};({...a(`after a static block`)})})(),(()=>a(`after a constant`))(),console.log(n.join());
```

## prints {"mode":"minify","module":true,"ecma":2015,"compress":{"ecma":2015},"mangle":false}: code

```
class Passed{}let log=[],note=value=>(log.push(value),{value});note(`after a class`);{let kept=note(`after a function`)}(()=>{!class{};({...note(`after a static block`)})})(),(()=>note(`after a constant`))(),console.log(log.join());
```

## prints {"mode":"minify","module":true,"compress":{},"mangle":true}: code

```
class t{}let n=[],e=t=>(n.push(t),{value:t});e("after a class");{let t=e("after a function")}(()=>{!class{};({...e("after a static block")})})(),e("after a constant"),console.log(n.join());
```

## prints {"mode":"copy"}: code

```
// The first statement of a body standing in its call's place goes: what
// printed it leaves neither a name nor a comma before the next.
class Passed {}
const log = [];
const note = (value) => {
	log.push(value);
	return { value };
};
(function () {
	(function () {})(Passed);
	note("after a class");
})();
const empty = () => {};
(() => {
	(() => {})(empty);
	const kept = note("after a function");
	return () => kept;
})();
(() => {
	(() => {
		class Unread {
			static {
				(() => {
					const unread = 0;
				})();
			}
		}
		return { ...note("after a static block") };
	})();
})();
(() => {
	const unread = 0;
	note("after a constant");
	return unread;
})();
console.log(log.join());

```
