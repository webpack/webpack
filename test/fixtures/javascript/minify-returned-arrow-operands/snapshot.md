## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,120|80,120|78,80]// const[121,126] name[127,130] =[131,132] [[133,134] ][134,135] ;[135,136] name[137,140] name[141,147] =[148,149] num[150,151] ;[151,152] const[153,158] name[159,165] =[166,167] function[168,176] ([177,178] )[178,179] {[180,181] if[183,185] ([186,187] name[187,193] )[193,194] return[195,201] name[202,208] ;[208,209] const[211,216] name[217,221] =[222,223] ([224,225] )[225,226] =>[227,229] string[230,236|231,235]="made" ;[236,237] return[239,245] name[246,250] ;[250,251] }[252,253] ;[253,254] name[255,258] .[258,259] name[259,263] ([263,264] name[264,270] ([270,271] )[271,272] ([272,273] )[273,274] )[274,275] ;[275,276] name[277,283] =[284,285] num[286,287] ;[287,288] name[289,292] .[292,293] name[293,297] ([297,298] name[298,304] ([304,305] )[305,306] )[306,307] ;[307,308] function[309,317] name[318,324] ([324,325] )[325,326] {[327,328] }[328,329] name[330,333] .[333,334] name[334,338] ([338,339] [[341,342] ([345,346] function[346,354] ([355,356] )[356,357] {[358,359] return[363,369] ([370,371] )[371,372] =>[373,375] name[376,382] ;[382,383] }[386,387] )[387,388] ([388,389] )[389,390] ,[390,391] num[394,395] ][397,398] [[398,399] num[399,400] ][400,401] ==/!=/===/!==[402,405] name[406,412] )[413,414] ;[414,415] ([416,417] ([417,418] )[418,419] =>[420,422] {[423,424] class[426,431] name[432,438] {[439,440] name[443,449] name[450,455] =[456,457] [[458,459] num[463,464] ,[464,465] ([469,470] function[470,478] ([479,480] )[480,481] {[482,483] name[488,491] ;[491,492] }[496,497] )[497,498] ([498,499] )[499,500] ][503,504] [[504,505] num[505,506] ][506,507] ;[507,508] }[510,511] }[512,513] )[513,514] ([514,515] )[515,516] ;[516,517] name[518,521] .[521,522] name[522,526] ([526,527] string[527,534|528,533]="after" )[534,535] ;[535,536] name[537,544] .[544,545] name[545,548] ([548,549] name[549,552] .[552,553] name[553,557] ([557,558] )[558,559] )[559,560] ;[560,561] end=562
```

## parses: tree

```
Program[0,562] sourceType="module"
  body[0]: VariableDeclaration[121,136] kind="const"
    declarations: VariableDeclarator[127,135]
      id: Identifier[127,130] name="log"
      init: ArrayExpression[133,135]
  body[1]: VariableDeclaration[137,152] kind="let"
    declarations: VariableDeclarator[141,151]
      id: Identifier[141,147] name="picked"
      init: Literal[150,151] value=0 raw="0"
  body[2]: VariableDeclaration[153,254] kind="const"
    declarations: VariableDeclarator[159,253]
      id: Identifier[159,165] name="choose"
      init: FunctionExpression[168,253]
        body: BlockStatement[180,253]
          body[0]: IfStatement[183,209]
            test: Identifier[187,193] name="picked"
            consequent: ReturnStatement[195,209]
              argument: Identifier[202,208] name="picked"
          body[1]: VariableDeclaration[211,237] kind="const"
            declarations: VariableDeclarator[217,236]
              id: Identifier[217,221] name="made"
              init: ArrowFunctionExpression[224,236] expression
                body: Literal[230,236] value="made" raw="\"made\""
          body[2]: ReturnStatement[239,251]
            argument: Identifier[246,250] name="made"
  body[3]: ExpressionStatement[255,276]
    expression: CallExpression[255,275]
      callee: MemberExpression[255,263]
        object: Identifier[255,258] name="log"
        property: Identifier[259,263] name="push"
      arguments: CallExpression[264,274]
        callee: CallExpression[264,272]
          callee: Identifier[264,270] name="choose"
  body[4]: ExpressionStatement[277,288]
    expression: AssignmentExpression[277,287] operator="="
      left: Identifier[277,283] name="picked"
      right: Literal[286,287] value=2 raw="2"
  body[5]: ExpressionStatement[289,308]
    expression: CallExpression[289,307]
      callee: MemberExpression[289,297]
        object: Identifier[289,292] name="log"
        property: Identifier[293,297] name="push"
      arguments: CallExpression[298,306]
        callee: Identifier[298,304] name="choose"
  body[6]: FunctionDeclaration[309,329]
    id: Identifier[318,324] name="shared"
    body: BlockStatement[327,329]
  body[7]: ExpressionStatement[330,415]
    expression: CallExpression[330,414]
      callee: MemberExpression[330,338]
        object: Identifier[330,333] name="log"
        property: Identifier[334,338] name="push"
      arguments: BinaryExpression[341,412] operator="==="
        left: MemberExpression[341,401] computed
          object: ArrayExpression[341,398]
            elements[0]: CallExpression[345,390]
              callee: FunctionExpression[346,387]
                body: BlockStatement[358,387]
                  body: ReturnStatement[363,383]
                    argument: ArrowFunctionExpression[370,382] expression
                      body: Identifier[376,382] name="shared"
            elements[1]: Literal[394,395] value=0 raw="0"
          property: Literal[399,400] value=0 raw="0"
        right: Identifier[406,412] name="shared"
  body[8]: ExpressionStatement[416,517]
    expression: CallExpression[416,516]
      callee: ArrowFunctionExpression[417,513]
        body: BlockStatement[423,513]
          body: ClassDeclaration[426,511]
            id: Identifier[432,438] name="Unread"
            body: ClassBody[439,511]
              body: PropertyDefinition[443,508] static
                key: Identifier[450,455] name="value"
                value: MemberExpression[458,507] computed
                  object: ArrayExpression[458,504]
                    elements[0]: Literal[463,464] value=0 raw="0"
                    elements[1]: CallExpression[469,500]
                      callee: FunctionExpression[470,497]
                        body: BlockStatement[482,497]
                          body: ExpressionStatement[488,492]
                            expression: Identifier[488,491] name="log"
                  property: Literal[505,506] value=1 raw="1"
  body[9]: ExpressionStatement[518,536]
    expression: CallExpression[518,535]
      callee: MemberExpression[518,526]
        object: Identifier[518,521] name="log"
        property: Identifier[522,526] name="push"
      arguments: Literal[527,534] value="after" raw="\"after\""
  body[10]: ExpressionStatement[537,561]
    expression: CallExpression[537,560]
      callee: MemberExpression[537,548]
        object: Identifier[537,544] name="console"
        property: Identifier[545,548] name="log"
      arguments: CallExpression[549,559]
        callee: MemberExpression[549,557]
          object: Identifier[549,552] name="log"
          property: Identifier[553,557] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
let picked = 0;
const choose = function () {
  if (picked) return picked;
  const made = () => "made";
  return made;
};
log.push(choose()());
picked = 2;
log.push(choose());
function shared() {}
log.push(
  [
      function () {
        return () => shared;
      }(),
      0
    ][0] ===
    shared
);
(
  () => {
    class Unread {
      static value=[
        0,
        function () {
          log;
        }()
      ][1];
    }
  }
)();
log.push("after");
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];let picked=0;const choose=function(){if(picked)return picked;const made=()=>"made";return made};log.push(choose()());picked=2;log.push(choose());function shared(){}log.push([function(){return()=>shared}(),0][0]===shared);(()=>{class Unread{static value=[0,function(){log}()][1]}})();log.push("after");console.log(log.join());
```

## prints {"mode":"minify","module":true,"ecma":2022,"compress":{"ecma":2022},"mangle":true}: code

```
let n=[],t=0,u=function(){return t?t:()=>`made`};n.push(u()()),t=2,n.push(u());function o(){}n.push([()=>o,0][0]===o),n,n.push(`after`),console.log(n.join());
```

## prints {"mode":"minify","module":true,"compress":{},"mangle":true}: code

```
let o=[],e=0,c=function(){return e?e:()=>"made"};o.push(c()()),e=2,o.push(c());function n(){}o.push([()=>n,0][0]===n),o,o.push("after"),console.log(o.join());
```

## prints {"mode":"copy"}: code

```
// A function a call returned stands as an operand, an element or a statement
// only in the parentheses it takes there.
const log = [];
let picked = 0;
const choose = function () {
	if (picked) return picked;
	const made = () => "made";
	return made;
};
log.push(choose()());
picked = 2;
log.push(choose());
function shared() {}
log.push(
	[
		(function () {
			return () => shared;
		})(),
		0
	][0] === shared
);
(() => {
	class Unread {
		static value = [
			0,
			(function () {
				log;
			})()
		][1];
	}
})();
log.push("after");
console.log(log.join());

```
