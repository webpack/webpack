## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,151|82,151|80,82]// const[152,157] name[158,161] =[162,163] [[164,165] ][165,166] ;[166,167] function[168,176] name[177,182] ([182,183] name[183,188] )[188,189] {[190,191] if[193,195] ([196,197] name[197,202] )[202,203] return[204,210] name[211,216] ;[216,217] const[219,224] name[225,233] =[234,235] ([236,237] )[237,238] =>[239,241] string[242,249|243,248]="arrow" ;[249,250] return[252,258] name[259,267] ;[267,268] }[269,270] function[271,279] name[280,287] ([287,288] name[288,293] ,[293,294] name[295,300] )[300,301] {[302,303] if[305,307] ([308,309] name[309,314] )[314,315] return[316,322] name[323,328] ;[328,329] const[331,336] name[337,345] =[346,347] ([348,349] )[349,350] =>[351,353] name[354,359] ;[359,360] return[362,368] name[369,377] ;[377,378] }[379,380] const[381,386] name[387,393] =[394,395] ([396,397] name[397,402] )[402,403] =>[404,406] {[407,408] if[410,412] ([413,414] name[414,419] )[419,420] {[421,422] return[425,431] name[432,437] ;[437,438] }[440,441] name[443,446] name[447,455] =[456,457] name[458,463] ([464,465] name[465,470] )[470,471] =>[472,474] name[475,480] ;[480,481] return[483,489] name[490,498] ;[498,499] }[500,501] ;[501,502] function[503,511] name[512,517] ([517,518] name[518,523] )[523,524] {[525,526] if[528,530] ([531,532] name[532,537] )[537,538] return[539,545] name[546,551] ;[551,552] const[554,559] name[560,568] =[569,570] function[571,579] ([580,581] )[581,582] {[583,584] return[587,593] string[594,604|595,603]="function" ;[604,605] }[607,608] ;[608,609] return[611,617] name[618,626] ;[626,627] }[628,629] name[630,633] .[633,634] name[634,638] ([638,639] name[639,644] ([644,645] string[645,652|646,651]="given" )[652,653] ,[653,654] name[655,660] ([660,661] )[661,662] ([662,663] )[663,664] ,[664,665] name[666,673] ([673,674] string[674,681|675,680]="given" ,[681,682] num[683,684] )[684,685] ,[685,686] name[687,694] ([694,695] num[695,696] ,[696,697] string[698,705|699,704]="other" )[705,706] ([706,707] )[707,708] )[708,709] ;[709,710] name[711,714] .[714,715] name[715,719] ([719,720] name[720,726] ([726,727] string[727,734|728,733]="given" )[734,735] ,[735,736] typeof[737,743] name[744,750] ([750,751] )[751,752] ,[752,753] name[754,759] ([759,760] string[760,767|761,766]="given" )[767,768] ,[768,769] name[770,775] ([775,776] )[776,777] ([777,778] )[778,779] )[779,780] ;[780,781] name[782,789] .[789,790] name[790,793] ([793,794] name[794,797] .[797,798] name[798,802] ([802,803] )[803,804] )[804,805] ;[805,806] end=807
```

## parses: tree

```
Program[0,807] sourceType="module"
  body[0]: VariableDeclaration[152,167] kind="const"
    declarations: VariableDeclarator[158,166]
      id: Identifier[158,161] name="log"
      init: ArrayExpression[164,166]
  body[1]: FunctionDeclaration[168,270]
    id: Identifier[177,182] name="plain"
    params: Identifier[183,188] name="given"
    body: BlockStatement[190,270]
      body[0]: IfStatement[193,217]
        test: Identifier[197,202] name="given"
        consequent: ReturnStatement[204,217]
          argument: Identifier[211,216] name="given"
      body[1]: VariableDeclaration[219,250] kind="const"
        declarations: VariableDeclarator[225,249]
          id: Identifier[225,233] name="fallback"
          init: ArrowFunctionExpression[236,249] expression
            body: Literal[242,249] value="arrow" raw="\"arrow\""
      body[2]: ReturnStatement[252,268]
        argument: Identifier[259,267] name="fallback"
  body[2]: FunctionDeclaration[271,380]
    id: Identifier[280,287] name="reading"
    params[0]: Identifier[288,293] name="given"
    params[1]: Identifier[295,300] name="other"
    body: BlockStatement[302,380]
      body[0]: IfStatement[305,329]
        test: Identifier[309,314] name="given"
        consequent: ReturnStatement[316,329]
          argument: Identifier[323,328] name="given"
      body[1]: VariableDeclaration[331,360] kind="const"
        declarations: VariableDeclarator[337,359]
          id: Identifier[337,345] name="fallback"
          init: ArrowFunctionExpression[348,359] expression
            body: Identifier[354,359] name="other"
      body[2]: ReturnStatement[362,378]
        argument: Identifier[369,377] name="fallback"
  body[3]: VariableDeclaration[381,502] kind="const"
    declarations: VariableDeclarator[387,501]
      id: Identifier[387,393] name="nested"
      init: ArrowFunctionExpression[396,501]
        params: Identifier[397,402] name="given"
        body: BlockStatement[407,501]
          body[0]: IfStatement[410,441]
            test: Identifier[414,419] name="given"
            consequent: BlockStatement[421,441]
              body: ReturnStatement[425,438]
                argument: Identifier[432,437] name="given"
          body[1]: VariableDeclaration[443,481] kind="let"
            declarations: VariableDeclarator[447,480]
              id: Identifier[447,455] name="fallback"
              init: ArrowFunctionExpression[458,480] expression async
                params: Identifier[465,470] name="value"
                body: Identifier[475,480] name="value"
          body[2]: ReturnStatement[483,499]
            argument: Identifier[490,498] name="fallback"
  body[4]: FunctionDeclaration[503,629]
    id: Identifier[512,517] name="whole"
    params: Identifier[518,523] name="given"
    body: BlockStatement[525,629]
      body[0]: IfStatement[528,552]
        test: Identifier[532,537] name="given"
        consequent: ReturnStatement[539,552]
          argument: Identifier[546,551] name="given"
      body[1]: VariableDeclaration[554,609] kind="const"
        declarations: VariableDeclarator[560,608]
          id: Identifier[560,568] name="fallback"
          init: FunctionExpression[571,608]
            body: BlockStatement[583,608]
              body: ReturnStatement[587,605]
                argument: Literal[594,604] value="function" raw="\"function\""
      body[2]: ReturnStatement[611,627]
        argument: Identifier[618,626] name="fallback"
  body[5]: ExpressionStatement[630,710]
    expression: CallExpression[630,709]
      callee: MemberExpression[630,638]
        object: Identifier[630,633] name="log"
        property: Identifier[634,638] name="push"
      arguments[0]: CallExpression[639,653]
        callee: Identifier[639,644] name="plain"
        arguments: Literal[645,652] value="given" raw="\"given\""
      arguments[1]: CallExpression[655,664]
        callee: CallExpression[655,662]
          callee: Identifier[655,660] name="plain"
      arguments[2]: CallExpression[666,685]
        callee: Identifier[666,673] name="reading"
        arguments[0]: Literal[674,681] value="given" raw="\"given\""
        arguments[1]: Literal[683,684] value=1 raw="1"
      arguments[3]: CallExpression[687,708]
        callee: CallExpression[687,706]
          callee: Identifier[687,694] name="reading"
          arguments[0]: Literal[695,696] value=0 raw="0"
          arguments[1]: Literal[698,705] value="other" raw="\"other\""
  body[6]: ExpressionStatement[711,781]
    expression: CallExpression[711,780]
      callee: MemberExpression[711,719]
        object: Identifier[711,714] name="log"
        property: Identifier[715,719] name="push"
      arguments[0]: CallExpression[720,735]
        callee: Identifier[720,726] name="nested"
        arguments: Literal[727,734] value="given" raw="\"given\""
      arguments[1]: UnaryExpression[737,752] prefix operator="typeof"
        argument: CallExpression[744,752]
          callee: Identifier[744,750] name="nested"
      arguments[2]: CallExpression[754,768]
        callee: Identifier[754,759] name="whole"
        arguments: Literal[760,767] value="given" raw="\"given\""
      arguments[3]: CallExpression[770,779]
        callee: CallExpression[770,777]
          callee: Identifier[770,775] name="whole"
  body[7]: ExpressionStatement[782,806]
    expression: CallExpression[782,805]
      callee: MemberExpression[782,793]
        object: Identifier[782,789] name="console"
        property: Identifier[790,793] name="log"
      arguments: CallExpression[794,804]
        callee: MemberExpression[794,802]
          object: Identifier[794,797] name="log"
          property: Identifier[798,802] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
function plain(given) {
  if (given) return given;
  const fallback = () => "arrow";
  return fallback;
}
function reading(given, other) {
  if (given) return given;
  const fallback = () => other;
  return fallback;
}
const nested = (given) => {
  if (given) {
    return given;
  }
  let fallback = async (value) => value;
  return fallback;
};
function whole(given) {
  if (given) return given;
  const fallback = function () {
    return "function";
  };
  return fallback;
}
log.push(plain("given"), plain()(), reading("given", 1), reading(0, "other")());
log.push(nested("given"), typeof nested(), whole("given"), whole()());
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];function plain(given){if(given)return given;const fallback=()=>"arrow";return fallback}function reading(given,other){if(given)return given;const fallback=()=>other;return fallback}const nested=given=>{if(given){return given}let fallback=async value=>value;return fallback};function whole(given){if(given)return given;const fallback=function(){return"function"};return fallback}log.push(plain("given"),plain()(),reading("given",1),reading(0,"other")());log.push(nested("given"),typeof nested(),whole("given"),whole()());console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":{}}: code

```
const log=[];function plain(n){return n?n:()=>`arrow`}function reading(n,e){return n?n:()=>e}const nested=n=>n?n:async n=>n;function whole(n){return n||function(){return`function`}}log.push(plain(`given`),plain()(),reading(`given`,1),reading(0,`other`)()),log.push(nested(`given`),typeof nested(),whole(`given`),whole()()),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
const log=[];function plain(given){return given?given:()=>`arrow`}function reading(given,other){return given?given:()=>other}const nested=given=>given?given:async value=>value;function whole(given){return given||function(){return`function`}}log.push(plain(`given`),plain()(),reading(`given`,1),reading(0,`other`)()),log.push(nested(`given`),typeof nested(),whole(`given`),whole()()),console.log(log.join());
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":{}}: code

```
const log=[];function plain(n){return n?n:()=>"arrow"}function reading(n,e){return n?n:()=>e}const nested=n=>n?n:async n=>n;function whole(n){return n||function(){return"function"}}log.push(plain("given"),plain()(),reading("given",1),reading(0,"other")()),log.push(nested("given"),typeof nested(),whole("given"),whole()()),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// An arrow declared after the `if` that returns first moves into the `return`:
// it needs parentheses as the right operand of `||`, or a conditional.
const log = [];
function plain(given) {
	if (given) return given;
	const fallback = () => "arrow";
	return fallback;
}
function reading(given, other) {
	if (given) return given;
	const fallback = () => other;
	return fallback;
}
const nested = (given) => {
	if (given) {
		return given;
	}
	let fallback = async (value) => value;
	return fallback;
};
function whole(given) {
	if (given) return given;
	const fallback = function () {
		return "function";
	};
	return fallback;
}
log.push(plain("given"), plain()(), reading("given", 1), reading(0, "other")());
log.push(nested("given"), typeof nested(), whole("given"), whole()());
console.log(log.join());

```
