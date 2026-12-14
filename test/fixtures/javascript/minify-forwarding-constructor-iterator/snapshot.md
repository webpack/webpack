## tokenizes: tokens

```
var[0,3] name[4,20] =[21,22] name[23,28] .[28,29] name[29,38] [[38,39] name[39,45] .[45,46] name[46,54] ][54,55] ;[55,56] name[57,62] .[62,63] name[63,72] [[72,73] name[73,79] .[79,80] name[80,88] ][88,89] =[90,91] function[92,100] *[100,101] ([102,103] )[103,104] {[105,106] name[108,115] .[115,116] name[116,119] ([119,120] string[120,130|121,129]="iterator" )[130,131] ;[131,132] name[134,139] num[140,141] ;[141,142] }[143,144] ;[144,145] class[147,152] name[153,157] {[158,159] name[161,172] ([172,173] name[173,178] )[178,179] {[180,181] name[182,189] .[189,190] name[190,193] ([193,194] string[194,201|195,200]="value" ,[201,202] name[203,208] )[208,209] ;[209,210] }[211,212] }[213,214] class[215,220] name[221,225] extends[226,233] name[234,238] {[239,240] name[242,253] ([253,254] ...[254,257] name[257,263] )[263,264] {[265,266] super[267,272] ([272,273] ...[273,276] name[276,282] )[282,283] ;[283,284] }[285,286] }[287,288] new[289,292] name[293,297] ([297,298] num[298,299] )[299,300] ;[300,301] name[302,307] .[307,308] name[308,317] [[317,318] name[318,324] .[324,325] name[325,333] ][333,334] =[335,336] name[337,353] ;[353,354] var[356,359] name[360,377] =[378,379] name[380,386] .[386,387] name[387,401] ([401,402] [[402,403] ][403,404] [[404,405] name[405,411] .[411,412] name[412,420] ][420,421] ([421,422] )[422,423] )[423,424] ;[424,425] var[426,429] name[430,442] =[443,444] name[445,462] .[462,463] name[463,467] ;[467,468] name[469,486] .[486,487] name[487,491] =[492,493] function[494,502] ([503,504] )[504,505] {[506,507] var[509,512] name[513,519] =[520,521] name[522,534] .[534,535] name[535,539] ([539,540] this[540,544] )[544,545] ;[545,546] name[548,555] .[555,556] name[556,559] ([559,560] string[560,566|561,565]="next" ,[566,567] name[568,574] .[574,575] name[575,579] )[579,580] ;[580,581] if[583,585] ([586,587] !/~[587,588] name[588,594] .[594,595] name[595,599] )[599,600] name[601,607] .[607,608] name[608,613] =[614,615] num[616,617] ;[617,618] return[620,626] name[627,633] ;[633,634] }[635,636] ;[636,637] class[638,643] name[644,653] extends[654,661] name[662,666] {[667,668] name[670,681] ([681,682] )[682,683] {[684,685] super[686,691] ([691,692] ...[692,695] name[695,704] )[704,705] ;[705,706] }[707,708] }[709,710] new[711,714] name[715,724] ([724,725] num[725,726] )[726,727] ;[727,728] name[729,746] .[746,747] name[747,751] =[752,753] name[754,766] ;[766,767] class[769,774] name[775,782] extends[783,790] name[791,795] {[796,797] }[797,798] new[799,802] name[803,810] ([810,811] num[811,812] )[812,813] ;[813,814] end=815
```

## parses: tree

```
Program[0,815] sourceType="module"
  body[0]: VariableDeclaration[0,56] kind="var"
    declarations: VariableDeclarator[4,55]
      id: Identifier[4,20] name="originalIterator"
      init: MemberExpression[23,55] computed
        object: MemberExpression[23,38]
          object: Identifier[23,28] name="Array"
          property: Identifier[29,38] name="prototype"
        property: MemberExpression[39,54]
          object: Identifier[39,45] name="Symbol"
          property: Identifier[46,54] name="iterator"
  body[1]: ExpressionStatement[57,145]
    expression: AssignmentExpression[57,144] operator="="
      left: MemberExpression[57,89] computed
        object: MemberExpression[57,72]
          object: Identifier[57,62] name="Array"
          property: Identifier[63,72] name="prototype"
        property: MemberExpression[73,88]
          object: Identifier[73,79] name="Symbol"
          property: Identifier[80,88] name="iterator"
      right: FunctionExpression[92,144] generator
        body: BlockStatement[105,144]
          body[0]: ExpressionStatement[108,132]
            expression: CallExpression[108,131]
              callee: MemberExpression[108,119]
                object: Identifier[108,115] name="console"
                property: Identifier[116,119] name="log"
              arguments: Literal[120,130] value="iterator" raw="\"iterator\""
          body[1]: ExpressionStatement[134,142]
            expression: YieldExpression[134,141]
              argument: Literal[140,141] value=7 raw="7"
  body[2]: ClassDeclaration[147,214]
    id: Identifier[153,157] name="Base"
    body: ClassBody[158,214]
      body: MethodDefinition[161,212] kind="constructor"
        key: Identifier[161,172] name="constructor"
        value: FunctionExpression[172,212]
          params: Identifier[173,178] name="value"
          body: BlockStatement[180,212]
            body: ExpressionStatement[182,210]
              expression: CallExpression[182,209]
                callee: MemberExpression[182,193]
                  object: Identifier[182,189] name="console"
                  property: Identifier[190,193] name="log"
                arguments[0]: Literal[194,201] value="value" raw="\"value\""
                arguments[1]: Identifier[203,208] name="value"
  body[3]: ClassDeclaration[215,288]
    id: Identifier[221,225] name="Rest"
    superClass: Identifier[234,238] name="Base"
    body: ClassBody[239,288]
      body: MethodDefinition[242,286] kind="constructor"
        key: Identifier[242,253] name="constructor"
        value: FunctionExpression[253,286]
          params: RestElement[254,263]
            argument: Identifier[257,263] name="values"
          body: BlockStatement[265,286]
            body: ExpressionStatement[267,284]
              expression: CallExpression[267,283]
                callee: Super[267,272]
                arguments: SpreadElement[273,282]
                  argument: Identifier[276,282] name="values"
  body[4]: ExpressionStatement[289,301]
    expression: NewExpression[289,300]
      callee: Identifier[293,297] name="Rest"
      arguments: Literal[298,299] value=1 raw="1"
  body[5]: ExpressionStatement[302,354]
    expression: AssignmentExpression[302,353] operator="="
      left: MemberExpression[302,334] computed
        object: MemberExpression[302,317]
          object: Identifier[302,307] name="Array"
          property: Identifier[308,317] name="prototype"
        property: MemberExpression[318,333]
          object: Identifier[318,324] name="Symbol"
          property: Identifier[325,333] name="iterator"
      right: Identifier[337,353] name="originalIterator"
  body[6]: VariableDeclaration[356,425] kind="var"
    declarations: VariableDeclarator[360,424]
      id: Identifier[360,377] name="iteratorPrototype"
      init: CallExpression[380,424]
        callee: MemberExpression[380,401]
          object: Identifier[380,386] name="Object"
          property: Identifier[387,401] name="getPrototypeOf"
        arguments: CallExpression[402,423]
          callee: MemberExpression[402,421] computed
            object: ArrayExpression[402,404]
            property: MemberExpression[405,420]
              object: Identifier[405,411] name="Symbol"
              property: Identifier[412,420] name="iterator"
  body[7]: VariableDeclaration[426,468] kind="var"
    declarations: VariableDeclarator[430,467]
      id: Identifier[430,442] name="originalNext"
      init: MemberExpression[445,467]
        object: Identifier[445,462] name="iteratorPrototype"
        property: Identifier[463,467] name="next"
  body[8]: ExpressionStatement[469,637]
    expression: AssignmentExpression[469,636] operator="="
      left: MemberExpression[469,491]
        object: Identifier[469,486] name="iteratorPrototype"
        property: Identifier[487,491] name="next"
      right: FunctionExpression[494,636]
        body: BlockStatement[506,636]
          body[0]: VariableDeclaration[509,546] kind="var"
            declarations: VariableDeclarator[513,545]
              id: Identifier[513,519] name="result"
              init: CallExpression[522,545]
                callee: MemberExpression[522,539]
                  object: Identifier[522,534] name="originalNext"
                  property: Identifier[535,539] name="call"
                arguments: ThisExpression[540,544]
          body[1]: ExpressionStatement[548,581]
            expression: CallExpression[548,580]
              callee: MemberExpression[548,559]
                object: Identifier[548,555] name="console"
                property: Identifier[556,559] name="log"
              arguments[0]: Literal[560,566] value="next" raw="\"next\""
              arguments[1]: MemberExpression[568,579]
                object: Identifier[568,574] name="result"
                property: Identifier[575,579] name="done"
          body[2]: IfStatement[583,618]
            test: UnaryExpression[587,599] prefix operator="!"
              argument: MemberExpression[588,599]
                object: Identifier[588,594] name="result"
                property: Identifier[595,599] name="done"
            consequent: ExpressionStatement[601,618]
              expression: AssignmentExpression[601,617] operator="="
                left: MemberExpression[601,613]
                  object: Identifier[601,607] name="result"
                  property: Identifier[608,613] name="value"
                right: Literal[616,617] value=9 raw="9"
          body[3]: ReturnStatement[620,634]
            argument: Identifier[627,633] name="result"
  body[9]: ClassDeclaration[638,710]
    id: Identifier[644,653] name="Arguments"
    superClass: Identifier[662,666] name="Base"
    body: ClassBody[667,710]
      body: MethodDefinition[670,708] kind="constructor"
        key: Identifier[670,681] name="constructor"
        value: FunctionExpression[681,708]
          body: BlockStatement[684,708]
            body: ExpressionStatement[686,706]
              expression: CallExpression[686,705]
                callee: Super[686,691]
                arguments: SpreadElement[692,704]
                  argument: Identifier[695,704] name="arguments"
  body[10]: ExpressionStatement[711,728]
    expression: NewExpression[711,727]
      callee: Identifier[715,724] name="Arguments"
      arguments: Literal[725,726] value=2 raw="2"
  body[11]: ExpressionStatement[729,767]
    expression: AssignmentExpression[729,766] operator="="
      left: MemberExpression[729,751]
        object: Identifier[729,746] name="iteratorPrototype"
        property: Identifier[747,751] name="next"
      right: Identifier[754,766] name="originalNext"
  body[12]: ClassDeclaration[769,798]
    id: Identifier[775,782] name="Default"
    superClass: Identifier[791,795] name="Base"
    body: ClassBody[796,798]
  body[13]: ExpressionStatement[799,814]
    expression: NewExpression[799,813]
      callee: Identifier[803,810] name="Default"
      arguments: Literal[811,812] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var originalIterator = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] =
  function*() {
    console.log("iterator");
    yield 7;
  };
class Base {
  constructor(value) {
    console.log("value", value);
  }
}
class Rest extends Base {
  constructor(...values) {
    super(...values);
  }
}
new Rest(1);
Array.prototype[Symbol.iterator] = originalIterator;
var iteratorPrototype = Object.getPrototypeOf([][Symbol.iterator]());
var originalNext = iteratorPrototype.next;
iteratorPrototype.next =
  function() {
    var result = originalNext.call(this);
    console.log("next", result.done);
    if (!result.done) result.value = 9;
    return result;
  };
class Arguments extends Base {
  constructor() {
    super(...arguments);
  }
}
new Arguments(2);
iteratorPrototype.next = originalNext;
class Default extends Base {}
new Default(3);
```

## prints {"mode":"minify"}: code

```
var originalIterator=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function*(){console.log("iterator");yield 7};class Base{constructor(value){console.log("value",value)}}class Rest extends Base{constructor(...values){super(...values)}}new Rest(1);Array.prototype[Symbol.iterator]=originalIterator;var iteratorPrototype=Object.getPrototypeOf([][Symbol.iterator]());var originalNext=iteratorPrototype.next;iteratorPrototype.next=function(){var result=originalNext.call(this);console.log("next",result.done);if(!result.done)result.value=9;return result};class Arguments extends Base{constructor(){super(...arguments)}}new Arguments(2);iteratorPrototype.next=originalNext;class Default extends Base{}new Default(3);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
var originalIterator=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function*(){console.log("iterator"),yield 7};class Base{constructor(value){console.log("value",value)}}class Rest extends Base{constructor(...values){super(...values)}}new Rest(1),Array.prototype[Symbol.iterator]=originalIterator;var iteratorPrototype=Object.getPrototypeOf([][Symbol.iterator]()),originalNext=iteratorPrototype.next;iteratorPrototype.next=function(){var result=originalNext.call(this);return console.log("next",result.done),result.done||(result.value=9),result};class Arguments extends Base{constructor(){super(...arguments)}}new Arguments(2),iteratorPrototype.next=originalNext;class Default extends Base{}new Default(3);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false,"passes":2},"mangle":true,"toplevel":true}: code

```
var t=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function*(){console.log("iterator"),yield 7};class e{constructor(t){console.log("value",t)}}class r extends e{constructor(...t){super(...t)}}new r(1),Array.prototype[Symbol.iterator]=t;var o=Object.getPrototypeOf([][Symbol.iterator]()),a=o.next;o.next=function(){var t=a.call(this);return console.log("next",t.done),t.done||(t.value=9),t};class s extends e{constructor(){super(...arguments)}}new s(2),o.next=a;class l extends e{}new l(3);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":true,"format":{"semicolons":false}}: code

```
var originalIterator=Array.prototype[Symbol.iterator]
Array.prototype[Symbol.iterator]=function*(){console.log("iterator"),yield 7}
class Base{constructor(t){console.log("value",t)}}class Rest extends Base{constructor(...t){super(...t)}}new Rest(1),Array.prototype[Symbol.iterator]=originalIterator
var iteratorPrototype=Object.getPrototypeOf([][Symbol.iterator]()),originalNext=iteratorPrototype.next
iteratorPrototype.next=function(){var t=originalNext.call(this)
return console.log("next",t.done),t.done||(t.value=9),t}
class Arguments extends Base{constructor(){super(...arguments)}}new Arguments(2),iteratorPrototype.next=originalNext
class Default extends Base{}new Default(3)

```

## prints {"mode":"copy"}: code

```
var originalIterator = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function* () {
	console.log("iterator");
	yield 7;
};

class Base {
	constructor(value) { console.log("value", value); }
}
class Rest extends Base {
	constructor(...values) { super(...values); }
}
new Rest(1);
Array.prototype[Symbol.iterator] = originalIterator;

var iteratorPrototype = Object.getPrototypeOf([][Symbol.iterator]());
var originalNext = iteratorPrototype.next;
iteratorPrototype.next = function () {
	var result = originalNext.call(this);
	console.log("next", result.done);
	if (!result.done) result.value = 9;
	return result;
};
class Arguments extends Base {
	constructor() { super(...arguments); }
}
new Arguments(2);
iteratorPrototype.next = originalNext;

class Default extends Base {}
new Default(3);

```
