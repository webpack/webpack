## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,34] ([34,35] )[35,36] {[37,38] return[39,45] num[46,47] ;[47,48] }[49,50] name[52,61] .[61,62] name[62,71] .[71,72] name[72,79] =[80,81] function[82,90] ([91,92] )[92,93] {[94,95] name[96,103] .[103,104] name[104,107] ([107,108] string[108,133|109,132]="unexpected-new-coercion" )[133,134] ;[134,135] return[136,142] num[143,144] ;[144,145] }[146,147] ;[147,148] name[150,157] .[157,158] name[158,161] ([161,162] string[162,167|163,166]="new" ,[167,168] new[169,172] name[173,182] ([182,183] )[183,184] ==/!=/===/!==[185,188] num[189,190] )[190,191] ;[191,192] name[194,199] function[200,208] name[209,221] ([221,222] )[222,223] {[224,225] return[226,232] num[233,234] ;[234,235] }[236,237] const[239,244] name[245,255] =[256,257] name[258,265] .[265,266] name[266,275] .[275,276] name[276,283] ;[283,284] name[286,293] .[293,294] name[294,303] .[303,304] name[304,311] =[312,313] function[314,322] ([323,324] )[324,325] {[326,327] name[328,335] .[335,336] name[336,339] ([339,340] string[340,367|341,366]="unexpected-async-coercion" )[367,368] ;[368,369] return[370,376] num[377,378] ;[378,379] }[380,381] ;[381,382] try[384,387] {[388,389] name[390,397] .[397,398] name[398,401] ([401,402] string[402,409|403,408]="async" ,[409,410] name[411,423] ([423,424] )[424,425] ==/!=/===/!==[426,429] num[430,431] )[431,432] ;[432,433] }[434,435] finally[437,444] {[445,446] name[447,454] .[454,455] name[455,464] .[464,465] name[465,472] =[473,474] name[475,485] ;[485,486] }[487,488] function[490,498] *[498,499] name[500,509] ([509,510] )[510,511] {[512,513] return[514,520] num[521,522] ;[522,523] }[524,525] name[527,536] .[536,537] name[537,546] .[546,547] name[547,554] =[555,556] function[557,565] ([566,567] )[567,568] {[569,570] name[571,578] .[578,579] name[579,582] ([582,583] string[583,614|584,613]="unexpected-generator-coercion" )[614,615] ;[615,616] return[617,623] num[624,625] ;[625,626] }[627,628] ;[628,629] name[631,638] .[638,639] name[639,642] ([642,643] string[643,654|644,653]="generator" ,[654,655] name[656,665] ([665,666] )[666,667] ==/!=/===/!==[668,671] num[672,673] )[673,674] ;[674,675] function[677,685] name[686,693] ([693,694] name[694,699] )[699,700] {[701,702] return[703,709] name[710,715] <</>>/>>>[716,719] num[720,721] ;[721,722] }[723,724] name[726,733] .[733,734] name[734,737] ([737,738] string[738,746|739,745]="number" ,[746,747] name[748,755] ([755,756] string[756,759|757,758]="0" )[759,760] ==/!=/===/!==[761,764] num[765,766] )[766,767] ;[767,768] }[769,770] )[770,771] ([771,772] )[772,773] ;[773,774] end=775
```

## parses: tree

```
Program[0,775] sourceType="module"
  body: ExpressionStatement[0,774]
    expression: CallExpression[0,773]
      callee: FunctionExpression[1,770]
        body: BlockStatement[13,770]
          body[0]: FunctionDeclaration[16,50]
            id: Identifier[25,34] name="Construct"
            body: BlockStatement[37,50]
              body: ReturnStatement[39,48]
                argument: Literal[46,47] value=0 raw="0"
          body[1]: ExpressionStatement[52,148]
            expression: AssignmentExpression[52,147] operator="="
              left: MemberExpression[52,79]
                object: MemberExpression[52,71]
                  object: Identifier[52,61] name="Construct"
                  property: Identifier[62,71] name="prototype"
                property: Identifier[72,79] name="valueOf"
              right: FunctionExpression[82,147]
                body: BlockStatement[94,147]
                  body[0]: ExpressionStatement[96,135]
                    expression: CallExpression[96,134]
                      callee: MemberExpression[96,107]
                        object: Identifier[96,103] name="console"
                        property: Identifier[104,107] name="log"
                      arguments: Literal[108,133] value="unexpected-new-coercion" raw="\"unexpected-new-coercion\""
                  body[1]: ReturnStatement[136,145]
                    argument: Literal[143,144] value=0 raw="0"
          body[2]: ExpressionStatement[150,192]
            expression: CallExpression[150,191]
              callee: MemberExpression[150,161]
                object: Identifier[150,157] name="console"
                property: Identifier[158,161] name="log"
              arguments[0]: Literal[162,167] value="new" raw="\"new\""
              arguments[1]: BinaryExpression[169,190] operator="==="
                left: NewExpression[169,184]
                  callee: Identifier[173,182] name="Construct"
                right: Literal[189,190] value=0 raw="0"
          body[3]: FunctionDeclaration[194,237] async
            id: Identifier[209,221] name="asynchronous"
            body: BlockStatement[224,237]
              body: ReturnStatement[226,235]
                argument: Literal[233,234] value=0 raw="0"
          body[4]: VariableDeclaration[239,284] kind="const"
            declarations: VariableDeclarator[245,283]
              id: Identifier[245,255] name="oldValueOf"
              init: MemberExpression[258,283]
                object: MemberExpression[258,275]
                  object: Identifier[258,265] name="Promise"
                  property: Identifier[266,275] name="prototype"
                property: Identifier[276,283] name="valueOf"
          body[5]: ExpressionStatement[286,382]
            expression: AssignmentExpression[286,381] operator="="
              left: MemberExpression[286,311]
                object: MemberExpression[286,303]
                  object: Identifier[286,293] name="Promise"
                  property: Identifier[294,303] name="prototype"
                property: Identifier[304,311] name="valueOf"
              right: FunctionExpression[314,381]
                body: BlockStatement[326,381]
                  body[0]: ExpressionStatement[328,369]
                    expression: CallExpression[328,368]
                      callee: MemberExpression[328,339]
                        object: Identifier[328,335] name="console"
                        property: Identifier[336,339] name="log"
                      arguments: Literal[340,367] value="unexpected-async-coercion" raw="\"unexpected-async-coercion\""
                  body[1]: ReturnStatement[370,379]
                    argument: Literal[377,378] value=0 raw="0"
          body[6]: TryStatement[384,488]
            block: BlockStatement[388,435]
              body: ExpressionStatement[390,433]
                expression: CallExpression[390,432]
                  callee: MemberExpression[390,401]
                    object: Identifier[390,397] name="console"
                    property: Identifier[398,401] name="log"
                  arguments[0]: Literal[402,409] value="async" raw="\"async\""
                  arguments[1]: BinaryExpression[411,431] operator="==="
                    left: CallExpression[411,425]
                      callee: Identifier[411,423] name="asynchronous"
                    right: Literal[430,431] value=0 raw="0"
            finalizer: BlockStatement[445,488]
              body: ExpressionStatement[447,486]
                expression: AssignmentExpression[447,485] operator="="
                  left: MemberExpression[447,472]
                    object: MemberExpression[447,464]
                      object: Identifier[447,454] name="Promise"
                      property: Identifier[455,464] name="prototype"
                    property: Identifier[465,472] name="valueOf"
                  right: Identifier[475,485] name="oldValueOf"
          body[7]: FunctionDeclaration[490,525] generator
            id: Identifier[500,509] name="generator"
            body: BlockStatement[512,525]
              body: ReturnStatement[514,523]
                argument: Literal[521,522] value=0 raw="0"
          body[8]: ExpressionStatement[527,629]
            expression: AssignmentExpression[527,628] operator="="
              left: MemberExpression[527,554]
                object: MemberExpression[527,546]
                  object: Identifier[527,536] name="generator"
                  property: Identifier[537,546] name="prototype"
                property: Identifier[547,554] name="valueOf"
              right: FunctionExpression[557,628]
                body: BlockStatement[569,628]
                  body[0]: ExpressionStatement[571,616]
                    expression: CallExpression[571,615]
                      callee: MemberExpression[571,582]
                        object: Identifier[571,578] name="console"
                        property: Identifier[579,582] name="log"
                      arguments: Literal[583,614] value="unexpected-generator-coercion" raw="\"unexpected-generator-coercion\""
                  body[1]: ReturnStatement[617,626]
                    argument: Literal[624,625] value=0 raw="0"
          body[9]: ExpressionStatement[631,675]
            expression: CallExpression[631,674]
              callee: MemberExpression[631,642]
                object: Identifier[631,638] name="console"
                property: Identifier[639,642] name="log"
              arguments[0]: Literal[643,654] value="generator" raw="\"generator\""
              arguments[1]: BinaryExpression[656,673] operator="==="
                left: CallExpression[656,667]
                  callee: Identifier[656,665] name="generator"
                right: Literal[672,673] value=0 raw="0"
          body[10]: FunctionDeclaration[677,724]
            id: Identifier[686,693] name="numeric"
            params: Identifier[694,699] name="value"
            body: BlockStatement[701,724]
              body: ReturnStatement[703,722]
                argument: BinaryExpression[710,721] operator=">>>"
                  left: Identifier[710,715] name="value"
                  right: Literal[720,721] value=0 raw="0"
          body[11]: ExpressionStatement[726,768]
            expression: CallExpression[726,767]
              callee: MemberExpression[726,737]
                object: Identifier[726,733] name="console"
                property: Identifier[734,737] name="log"
              arguments[0]: Literal[738,746] value="number" raw="\"number\""
              arguments[1]: BinaryExpression[748,766] operator="==="
                left: CallExpression[748,760]
                  callee: Identifier[748,755] name="numeric"
                  arguments: Literal[756,759] value="0" raw="\"0\""
                right: Literal[765,766] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function Construct() {
      return 0;
    }
    Construct.prototype.valueOf = function () {
      console.log("unexpected-new-coercion");
      return 0;
    };
    console.log("new", new Construct() === 0);
    async function asynchronous() {
      return 0;
    }
    const oldValueOf = Promise.prototype.valueOf;
    Promise.prototype.valueOf = function () {
      console.log("unexpected-async-coercion");
      return 0;
    };
    try {
      console.log("async", asynchronous() === 0);
    } finally {
      Promise.prototype.valueOf = oldValueOf;
    }
    function* generator() {
      return 0;
    }
    generator.prototype.valueOf = function () {
      console.log("unexpected-generator-coercion");
      return 0;
    };
    console.log("generator", generator() === 0);
    function numeric(value) {
      return value >>> 0;
    }
    console.log("number", numeric("0") === 0);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function Construct(){return 0}Construct.prototype.valueOf=function(){console.log("unexpected-new-coercion");return 0};console.log("new",new Construct===0);async function asynchronous(){return 0}const oldValueOf=Promise.prototype.valueOf;Promise.prototype.valueOf=function(){console.log("unexpected-async-coercion");return 0};try{console.log("async",asynchronous()===0)}finally{Promise.prototype.valueOf=oldValueOf}function*generator(){return 0}generator.prototype.valueOf=function(){console.log("unexpected-generator-coercion");return 0};console.log("generator",generator()===0);function numeric(value){return value>>>0}console.log("number",numeric("0")===0)})();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false,"defaults":false},"mangle":false,"ecma":2020}: code

```
!function(){function Construct(){return 0}Construct.prototype.valueOf=function(){console.log(`unexpected-new-coercion`);return 0};console.log(`new`,new Construct===0);async function asynchronous(){return 0}let oldValueOf=Promise.prototype.valueOf;Promise.prototype.valueOf=function(){console.log(`unexpected-async-coercion`);return 0};try{console.log(`async`,asynchronous()===0)}finally{Promise.prototype.valueOf=oldValueOf}function*generator(){return 0}generator.prototype.valueOf=function(){console.log(`unexpected-generator-coercion`);return 0};console.log(`generator`,generator()===0);function numeric(value){return value>>>0}console.log(`number`,numeric(`0`)===0)}();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false,"defaults":false,"comparisons":true},"mangle":false,"ecma":2020}: code

```
!function(){function Construct(){return 0}Construct.prototype.valueOf=function(){console.log(`unexpected-new-coercion`);return 0};console.log(`new`,new Construct===0);async function asynchronous(){return 0}let oldValueOf=Promise.prototype.valueOf;Promise.prototype.valueOf=function(){console.log(`unexpected-async-coercion`);return 0};try{console.log(`async`,asynchronous()===0)}finally{Promise.prototype.valueOf=oldValueOf}function*generator(){return 0}generator.prototype.valueOf=function(){console.log(`unexpected-generator-coercion`);return 0};console.log(`generator`,generator()===0);function numeric(value){return value>>>0}console.log(`number`,numeric(`0`)==0)}();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false,"defaults":false,"comparisons":false},"mangle":false,"ecma":2020}: code

```
!function(){function Construct(){return 0}Construct.prototype.valueOf=function(){console.log(`unexpected-new-coercion`);return 0};console.log(`new`,new Construct===0);async function asynchronous(){return 0}let oldValueOf=Promise.prototype.valueOf;Promise.prototype.valueOf=function(){console.log(`unexpected-async-coercion`);return 0};try{console.log(`async`,asynchronous()===0)}finally{Promise.prototype.valueOf=oldValueOf}function*generator(){return 0}generator.prototype.valueOf=function(){console.log(`unexpected-generator-coercion`);return 0};console.log(`generator`,generator()===0);function numeric(value){return value>>>0}console.log(`number`,numeric(`0`)===0)}();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false,"comparisons":false},"mangle":false,"ecma":2020}: code

```
!function(){function Construct(){return 0}Construct.prototype.valueOf=function(){return console.log(`unexpected-new-coercion`),0},console.log(`new`,new Construct===0);async function asynchronous(){return 0}let oldValueOf=Promise.prototype.valueOf;Promise.prototype.valueOf=function(){return console.log(`unexpected-async-coercion`),0};try{console.log(`async`,asynchronous()===0)}finally{Promise.prototype.valueOf=oldValueOf}function*generator(){return 0}generator.prototype.valueOf=function(){return console.log(`unexpected-generator-coercion`),0},console.log(`generator`,generator()===0);function numeric(value){return value>>>0}console.log(`number`,numeric(`0`)===0)}();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":false,"ecma":2020}: code

```
!function(){function Construct(){return 0}Construct.prototype.valueOf=function(){return console.log(`unexpected-new-coercion`),0},console.log(`new`,new Construct===0);async function asynchronous(){return 0}let oldValueOf=Promise.prototype.valueOf;Promise.prototype.valueOf=function(){return console.log(`unexpected-async-coercion`),0};try{console.log(`async`,asynchronous()===0)}finally{Promise.prototype.valueOf=oldValueOf}function*generator(){return 0}generator.prototype.valueOf=function(){return console.log(`unexpected-generator-coercion`),0},console.log(`generator`,generator()===0);function numeric(value){return value>>>0}console.log(`number`,numeric(`0`)==0)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function Construct() { return 0; }
	Construct.prototype.valueOf = function () { console.log("unexpected-new-coercion"); return 0; };
	console.log("new", new Construct() === 0);
	async function asynchronous() { return 0; }
	const oldValueOf = Promise.prototype.valueOf;
	Promise.prototype.valueOf = function () { console.log("unexpected-async-coercion"); return 0; };
	try { console.log("async", asynchronous() === 0); }
	finally { Promise.prototype.valueOf = oldValueOf; }
	function* generator() { return 0; }
	generator.prototype.valueOf = function () { console.log("unexpected-generator-coercion"); return 0; };
	console.log("generator", generator() === 0);
	function numeric(value) { return value >>> 0; }
	console.log("number", numeric("0") === 0);
})();

```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":true,"ecma":2020}: code

```
!function(){function o(){return 0}o.prototype.valueOf=function(){return console.log(`unexpected-new-coercion`),0},console.log(`new`,new o===0);async function e(){return 0}let n=Promise.prototype.valueOf;Promise.prototype.valueOf=function(){return console.log(`unexpected-async-coercion`),0};try{console.log(`async`,e()===0)}finally{Promise.prototype.valueOf=n}function*t(){return 0}t.prototype.valueOf=function(){return console.log(`unexpected-generator-coercion`),0},console.log(`generator`,t()===0);function r(o){return o>>>0}console.log(`number`,r(`0`)==0)}();
```
