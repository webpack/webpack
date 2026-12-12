## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] }[11,12] ;[12,13] var[14,17] name[18,21] =[22,23] [[24,25] ][25,26] ;[26,27] function[28,36] name[37,45] ([45,46] name[46,51] ,[51,52] name[53,61] )[61,62] {[63,64] comment[66,121|68,121|66,68]// name[123,131] .[131,132] name[132,141] =[142,143] name[144,149] .[149,150] name[150,156] ;[156,157] }[158,159] function[160,168] name[169,173] ([173,174] name[174,182] ,[182,183] name[184,188] )[188,189] {[190,191] name[193,196] .[196,197] name[197,201] ([201,202] [[202,203] string[203,209|204,208]="warn" ,[209,210] name[211,219] .[219,220] name[220,229] ,[229,230] name[231,235] ][235,236] )[236,237] ;[237,238] }[239,240] ([241,242] function[242,250] ([251,252] )[252,253] {[254,255] function[257,265] name[266,273] ([273,274] name[274,282] ,[282,283] name[284,288] )[288,289] {[290,291] var[294,297] name[298,309] =[310,311] name[312,320] .[320,321] name[321,330] ==/!=/===/!==[331,334] name[335,339] ;[339,340] return[343,349] name[350,361] ;[361,362] }[364,365] function[367,375] name[376,383] ([383,384] name[384,392] ,[392,393] name[394,398] ,[398,399] name[400,405] )[405,406] {[407,408] name[411,419] ([419,420] name[420,425] ,[425,426] name[427,435] )[435,436] ;[436,437] return[440,446] name[447,454] ([454,455] name[455,463] ,[463,464] name[465,469] )[469,470] ;[470,471] }[473,474] name[476,479] .[479,480] name[480,487] =[488,489] function[490,498] ([499,500] name[500,505] )[505,506] {[507,508] var[511,514] name[515,523] =[524,525] name[526,531] .[531,532] name[532,541] ;[541,542] var[545,548] name[549,553] =[554,555] name[556,561] .[561,562] name[562,575] ;[575,576] if[579,581] ([582,583] name[583,590] ([590,591] name[591,599] ,[599,600] name[601,605] ,[605,606] name[607,612] )[612,613] )[613,614] {[615,616] name[620,624] ([624,625] name[625,633] ,[633,634] name[635,639] )[639,640] ;[640,641] }[644,645] }[647,648] ;[648,649] }[650,651] )[651,652] ([652,653] )[653,654] ;[654,655] name[656,659] .[659,660] name[660,667] ([667,668] {[668,669] name[670,679] :[679,680] {[681,682] name[683,692] :[692,693] string[694,697|695,696]="a" }[698,699] ,[699,700] name[701,714] :[714,715] string[716,719|717,718]="b" ,[719,720] name[721,727] :[727,728] string[729,732|730,731]="b" }[733,734] )[734,735] ;[735,736] name[737,740] .[740,741] name[741,748] ([748,749] {[749,750] name[751,760] :[760,761] {[762,763] name[764,773] :[773,774] string[775,778|776,777]="b" }[779,780] ,[780,781] name[782,795] :[795,796] string[797,800|798,799]="b" ,[800,801] name[802,808] :[808,809] string[810,813|811,812]="c" }[814,815] )[815,816] ;[816,817] name[818,825] .[825,826] name[826,829] ([829,830] name[830,834] .[834,835] name[835,844] ([844,845] name[845,848] )[848,849] )[849,850] ;[850,851] end=852
```

## parses: tree

```
Program[0,852] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="out"
      init: ObjectExpression[10,12]
  body[1]: VariableDeclaration[14,27] kind="var"
    declarations: VariableDeclarator[18,26]
      id: Identifier[18,21] name="log"
      init: ArrayExpression[24,26]
  body[2]: FunctionDeclaration[28,159]
    id: Identifier[37,45] name="precache"
    params[0]: Identifier[46,51] name="fiber"
    params[1]: Identifier[53,61] name="textNode"
    body: BlockStatement[63,159]
      body: ExpressionStatement[123,157]
        expression: AssignmentExpression[123,156] operator="="
          left: MemberExpression[123,141]
            object: Identifier[123,131] name="textNode"
            property: Identifier[132,141] name="nodeValue"
          right: MemberExpression[144,156]
            object: Identifier[144,149] name="fiber"
            property: Identifier[150,156] name="cached"
  body[3]: FunctionDeclaration[160,240]
    id: Identifier[169,173] name="warn"
    params[0]: Identifier[174,182] name="textNode"
    params[1]: Identifier[184,188] name="text"
    body: BlockStatement[190,240]
      body: ExpressionStatement[193,238]
        expression: CallExpression[193,237]
          callee: MemberExpression[193,201]
            object: Identifier[193,196] name="log"
            property: Identifier[197,201] name="push"
          arguments: ArrayExpression[202,236]
            elements[0]: Literal[203,209] value="warn" raw="\"warn\""
            elements[1]: MemberExpression[211,229]
              object: Identifier[211,219] name="textNode"
              property: Identifier[220,229] name="nodeValue"
            elements[2]: Identifier[231,235] name="text"
  body[4]: ExpressionStatement[241,655]
    expression: CallExpression[241,654]
      callee: FunctionExpression[242,651]
        body: BlockStatement[254,651]
          body[0]: FunctionDeclaration[257,365]
            id: Identifier[266,273] name="differs"
            params[0]: Identifier[274,282] name="textNode"
            params[1]: Identifier[284,288] name="text"
            body: BlockStatement[290,365]
              body[0]: VariableDeclaration[294,340] kind="var"
                declarations: VariableDeclarator[298,339]
                  id: Identifier[298,309] name="isDifferent"
                  init: BinaryExpression[312,339] operator="!=="
                    left: MemberExpression[312,330]
                      object: Identifier[312,320] name="textNode"
                      property: Identifier[321,330] name="nodeValue"
                    right: Identifier[335,339] name="text"
              body[1]: ReturnStatement[343,362]
                argument: Identifier[350,361] name="isDifferent"
          body[1]: FunctionDeclaration[367,474]
            id: Identifier[376,383] name="hydrate"
            params[0]: Identifier[384,392] name="textNode"
            params[1]: Identifier[394,398] name="text"
            params[2]: Identifier[400,405] name="fiber"
            body: BlockStatement[407,474]
              body[0]: ExpressionStatement[411,437]
                expression: CallExpression[411,436]
                  callee: Identifier[411,419] name="precache"
                  arguments[0]: Identifier[420,425] name="fiber"
                  arguments[1]: Identifier[427,435] name="textNode"
              body[1]: ReturnStatement[440,471]
                argument: CallExpression[447,470]
                  callee: Identifier[447,454] name="differs"
                  arguments[0]: Identifier[455,463] name="textNode"
                  arguments[1]: Identifier[465,469] name="text"
          body[2]: ExpressionStatement[476,649]
            expression: AssignmentExpression[476,648] operator="="
              left: MemberExpression[476,487]
                object: Identifier[476,479] name="out"
                property: Identifier[480,487] name="exports"
              right: FunctionExpression[490,648]
                params: Identifier[500,505] name="fiber"
                body: BlockStatement[507,648]
                  body[0]: VariableDeclaration[511,542] kind="var"
                    declarations: VariableDeclarator[515,541]
                      id: Identifier[515,523] name="textNode"
                      init: MemberExpression[526,541]
                        object: Identifier[526,531] name="fiber"
                        property: Identifier[532,541] name="stateNode"
                  body[1]: VariableDeclaration[545,576] kind="var"
                    declarations: VariableDeclarator[549,575]
                      id: Identifier[549,553] name="text"
                      init: MemberExpression[556,575]
                        object: Identifier[556,561] name="fiber"
                        property: Identifier[562,575] name="memoizedProps"
                  body[2]: IfStatement[579,645]
                    test: CallExpression[583,613]
                      callee: Identifier[583,590] name="hydrate"
                      arguments[0]: Identifier[591,599] name="textNode"
                      arguments[1]: Identifier[601,605] name="text"
                      arguments[2]: Identifier[607,612] name="fiber"
                    consequent: BlockStatement[615,645]
                      body: ExpressionStatement[620,641]
                        expression: CallExpression[620,640]
                          callee: Identifier[620,624] name="warn"
                          arguments[0]: Identifier[625,633] name="textNode"
                          arguments[1]: Identifier[635,639] name="text"
  body[5]: ExpressionStatement[656,736]
    expression: CallExpression[656,735]
      callee: MemberExpression[656,667]
        object: Identifier[656,659] name="out"
        property: Identifier[660,667] name="exports"
      arguments: ObjectExpression[668,734]
        properties[0]: Property[670,699] kind="init"
          key: Identifier[670,679] name="stateNode"
          value: ObjectExpression[681,699]
            properties: Property[683,697] kind="init"
              key: Identifier[683,692] name="nodeValue"
              value: Literal[694,697] value="a" raw="\"a\""
        properties[1]: Property[701,719] kind="init"
          key: Identifier[701,714] name="memoizedProps"
          value: Literal[716,719] value="b" raw="\"b\""
        properties[2]: Property[721,732] kind="init"
          key: Identifier[721,727] name="cached"
          value: Literal[729,732] value="b" raw="\"b\""
  body[6]: ExpressionStatement[737,817]
    expression: CallExpression[737,816]
      callee: MemberExpression[737,748]
        object: Identifier[737,740] name="out"
        property: Identifier[741,748] name="exports"
      arguments: ObjectExpression[749,815]
        properties[0]: Property[751,780] kind="init"
          key: Identifier[751,760] name="stateNode"
          value: ObjectExpression[762,780]
            properties: Property[764,778] kind="init"
              key: Identifier[764,773] name="nodeValue"
              value: Literal[775,778] value="b" raw="\"b\""
        properties[1]: Property[782,800] kind="init"
          key: Identifier[782,795] name="memoizedProps"
          value: Literal[797,800] value="b" raw="\"b\""
        properties[2]: Property[802,813] kind="init"
          key: Identifier[802,808] name="cached"
          value: Literal[810,813] value="c" raw="\"c\""
  body[7]: ExpressionStatement[818,851]
    expression: CallExpression[818,850]
      callee: MemberExpression[818,829]
        object: Identifier[818,825] name="console"
        property: Identifier[826,829] name="log"
      arguments: CallExpression[830,849]
        callee: MemberExpression[830,844]
          object: Identifier[830,834] name="JSON"
          property: Identifier[835,844] name="stringify"
        arguments: Identifier[845,848] name="log"
```

## prints {"mode":"beautify"}: code

```
var out = {};
var log = [];
function precache(fiber, textNode) {
  textNode.nodeValue = fiber.cached;
}
function warn(textNode, text) {
  log.push(["warn", textNode.nodeValue, text]);
}
(
  function() {
    function differs(textNode, text) {
      var isDifferent = textNode.nodeValue !== text;
      return isDifferent;
    }
    function hydrate(textNode, text, fiber) {
      precache(fiber, textNode);
      return differs(textNode, text);
    }
    out.exports =
      function(fiber) {
        var textNode = fiber.stateNode;
        var text = fiber.memoizedProps;
        if (hydrate(textNode, text, fiber)) {
          warn(textNode, text);
        }
      };
  }
)();
out.exports({ stateNode: { nodeValue: "a" }, memoizedProps: "b", cached: "b" });
out.exports({ stateNode: { nodeValue: "b" }, memoizedProps: "b", cached: "c" });
console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
var out={};var log=[];function precache(fiber,textNode){textNode.nodeValue=fiber.cached}function warn(textNode,text){log.push(["warn",textNode.nodeValue,text])}(function(){function differs(textNode,text){var isDifferent=textNode.nodeValue!==text;return isDifferent}function hydrate(textNode,text,fiber){precache(fiber,textNode);return differs(textNode,text)}out.exports=function(fiber){var textNode=fiber.stateNode;var text=fiber.memoizedProps;if(hydrate(textNode,text,fiber)){warn(textNode,text)}}})();out.exports({stateNode:{nodeValue:"a"},memoizedProps:"b",cached:"b"});out.exports({stateNode:{nodeValue:"b"},memoizedProps:"b",cached:"c"});console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var out={},log=[];function precache(fiber,textNode){textNode.nodeValue=fiber.cached}function warn(textNode,text){log.push(["warn",textNode.nodeValue,text])}out.exports=function(fiber){var textNode=fiber.stateNode,text=fiber.memoizedProps;precache(fiber,textNode),textNode.nodeValue!==text&&warn(textNode,text)},out.exports({stateNode:{nodeValue:"a"},memoizedProps:"b",cached:"b"}),out.exports({stateNode:{nodeValue:"b"},memoizedProps:"b",cached:"c"}),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var out={},log=[];function precache(fiber,textNode){textNode.nodeValue=fiber.cached}function warn(textNode,text){log.push([`warn`,textNode.nodeValue,text])}out.exports=function(fiber){var textNode=fiber.stateNode,text=fiber.memoizedProps;precache(fiber,textNode),textNode.nodeValue!==text&&warn(textNode,text)},out.exports({stateNode:{nodeValue:`a`},memoizedProps:`b`,cached:`b`}),out.exports({stateNode:{nodeValue:`b`},memoizedProps:`b`,cached:`c`}),console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
var out = {};
var log = [];
function precache(fiber, textNode) {
	// Comparing before this runs would read the old value.
	textNode.nodeValue = fiber.cached;
}
function warn(textNode, text) {
	log.push(["warn", textNode.nodeValue, text]);
}
(function () {
	function differs(textNode, text) {
		var isDifferent = textNode.nodeValue !== text;
		return isDifferent;
	}
	function hydrate(textNode, text, fiber) {
		precache(fiber, textNode);
		return differs(textNode, text);
	}
	out.exports = function (fiber) {
		var textNode = fiber.stateNode;
		var text = fiber.memoizedProps;
		if (hydrate(textNode, text, fiber)) {
			warn(textNode, text);
		}
	};
})();
out.exports({ stateNode: { nodeValue: "a" }, memoizedProps: "b", cached: "b" });
out.exports({ stateNode: { nodeValue: "b" }, memoizedProps: "b", cached: "c" });
console.log(JSON.stringify(log));

```
