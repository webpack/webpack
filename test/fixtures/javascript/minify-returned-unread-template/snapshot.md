## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,33] )[33,34] {[35,36] return[38,44] {[45,46] name[49,57] :[57,58] function[59,67] ([68,69] )[69,70] {[71,72] name[76,79] .[79,80] name[80,84] ([84,85] name[85,89] )[89,90] ;[90,91] return[95,101] name[102,106] ;[106,107] }[110,111] }[113,114] ;[114,115] }[116,117] comment[118,194|120,194|118,120]// ([195,196] function[196,204] ([205,206] name[206,211] ,[211,212] name[213,219] )[219,220] {[221,222] name[224,227] .[227,228] name[228,232] ([232,233] string[233,239|234,238]="body" )[239,240] ;[240,241] return[243,249] `[250,251] template[251,257] ${[257,259] name[259,264] }[264,265] template[265,271] ${[271,273] name[273,279] ?[280,281] string[282,286|283,285]="on" :[287,288] string[289,294|290,293]="off" }[294,295] template[295,300] ${[300,302] name[302,308] }[308,309] template[309,310] `[310,311] ;[311,312] }[313,314] )[314,315] ([315,316] name[316,321] ([321,322] string[322,325|323,324]="a" )[325,326] ,[326,327] name[328,333] ([333,334] string[334,337|335,336]="b" )[337,338] )[338,339] ;[339,340] ([341,342] function[342,350] ([351,352] name[352,356] )[356,357] {[358,359] return[361,367] ([368,369] name[369,372] .[372,373] name[373,377] ([377,378] string[378,385|379,384]="arrow" )[385,386] ,[386,387] `[388,389] template[389,390] ${[390,392] name[392,396] }[396,397] template[397,398] `[398,399] )[399,400] ;[400,401] }[402,403] )[403,404] ([404,405] name[405,410] ([410,411] string[411,414|412,413]="c" )[414,415] )[415,416] ;[416,417] ([418,419] function[419,427] ([428,429] name[429,433] )[433,434] {[435,436] if[438,440] ([441,442] name[442,446] )[446,447] return[448,454] `[455,456] template[456,461] ${[461,463] name[463,467] }[467,468] template[468,468] `[468,469] ;[469,470] name[472,475] .[475,476] name[476,480] ([480,481] string[481,487|482,486]="none" )[487,488] ;[488,489] }[490,491] )[491,492] ([492,493] name[493,498] ([498,499] string[499,502|500,501]="d" )[502,503] )[503,504] ;[504,505] comment[506,543|508,543|506,508]// var[544,547] name[548,552] =[553,554] ([555,556] function[556,564] ([565,566] name[566,570] )[570,571] {[572,573] return[575,581] `[582,583] template[583,588] ${[588,590] name[590,594] }[594,595] template[595,595] `[595,596] ;[596,597] }[598,599] )[599,600] ([600,601] name[601,606] ([606,607] string[607,610|608,609]="e" )[610,611] )[611,612] ;[612,613] name[614,621] .[621,622] name[622,625] ([625,626] name[626,629] .[629,630] name[630,634] ([634,635] )[635,636] ,[636,637] name[638,642] )[642,643] ;[643,644] end=645
```

## parses: tree

```
Program[0,645] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,117]
    id: Identifier[23,28] name="value"
    params: Identifier[29,33] name="name"
    body: BlockStatement[35,117]
      body: ReturnStatement[38,115]
        argument: ObjectExpression[45,114]
          properties: Property[49,111] kind="init"
            key: Identifier[49,57] name="toString"
            value: FunctionExpression[59,111]
              body: BlockStatement[71,111]
                body[0]: ExpressionStatement[76,91]
                  expression: CallExpression[76,90]
                    callee: MemberExpression[76,84]
                      object: Identifier[76,79] name="log"
                      property: Identifier[80,84] name="push"
                    arguments: Identifier[85,89] name="name"
                body[1]: ReturnStatement[95,107]
                  argument: Identifier[102,106] name="name"
  body[2]: ExpressionStatement[195,340]
    expression: CallExpression[195,339]
      callee: FunctionExpression[196,314]
        params[0]: Identifier[206,211] name="first"
        params[1]: Identifier[213,219] name="second"
        body: BlockStatement[221,314]
          body[0]: ExpressionStatement[224,241]
            expression: CallExpression[224,240]
              callee: MemberExpression[224,232]
                object: Identifier[224,227] name="log"
                property: Identifier[228,232] name="push"
              arguments: Literal[233,239] value="body" raw="\"body\""
          body[1]: ReturnStatement[243,312]
            argument: TemplateLiteral[250,311]
              quasis[0]: TemplateElement[251,257] value={"raw":"first ","cooked":"first "}
              quasis[1]: TemplateElement[265,271] value={"raw":" then ","cooked":" then "}
              quasis[2]: TemplateElement[295,300] value={"raw":" and ","cooked":" and "}
              quasis[3]: TemplateElement[309,310] value={"raw":"!","cooked":"!"} tail
              expressions[0]: Identifier[259,264] name="first"
              expressions[1]: ConditionalExpression[273,294]
                test: Identifier[273,279] name="second"
                consequent: Literal[282,286] value="on" raw="\"on\""
                alternate: Literal[289,294] value="off" raw="\"off\""
              expressions[2]: Identifier[302,308] name="second"
      arguments[0]: CallExpression[316,326]
        callee: Identifier[316,321] name="value"
        arguments: Literal[322,325] value="a" raw="\"a\""
      arguments[1]: CallExpression[328,338]
        callee: Identifier[328,333] name="value"
        arguments: Literal[334,337] value="b" raw="\"b\""
  body[3]: ExpressionStatement[341,417]
    expression: CallExpression[341,416]
      callee: FunctionExpression[342,403]
        params: Identifier[352,356] name="part"
        body: BlockStatement[358,403]
          body: ReturnStatement[361,401]
            argument: SequenceExpression[369,399]
              expressions[0]: CallExpression[369,386]
                callee: MemberExpression[369,377]
                  object: Identifier[369,372] name="log"
                  property: Identifier[373,377] name="push"
                arguments: Literal[378,385] value="arrow" raw="\"arrow\""
              expressions[1]: TemplateLiteral[388,399]
                quasis[0]: TemplateElement[389,390] value={"raw":"<","cooked":"<"}
                quasis[1]: TemplateElement[397,398] value={"raw":">","cooked":">"} tail
                expressions: Identifier[392,396] name="part"
      arguments: CallExpression[405,415]
        callee: Identifier[405,410] name="value"
        arguments: Literal[411,414] value="c" raw="\"c\""
  body[4]: ExpressionStatement[418,505]
    expression: CallExpression[418,504]
      callee: FunctionExpression[419,491]
        params: Identifier[429,433] name="part"
        body: BlockStatement[435,491]
          body[0]: IfStatement[438,470]
            test: Identifier[442,446] name="part"
            consequent: ReturnStatement[448,470]
              argument: TemplateLiteral[455,469]
                quasis[0]: TemplateElement[456,461] value={"raw":"kept ","cooked":"kept "}
                quasis[1]: TemplateElement[468,468] value={"raw":"","cooked":""} tail
                expressions: Identifier[463,467] name="part"
          body[1]: ExpressionStatement[472,489]
            expression: CallExpression[472,488]
              callee: MemberExpression[472,480]
                object: Identifier[472,475] name="log"
                property: Identifier[476,480] name="push"
              arguments: Literal[481,487] value="none" raw="\"none\""
      arguments: CallExpression[493,503]
        callee: Identifier[493,498] name="value"
        arguments: Literal[499,502] value="d" raw="\"d\""
  body[5]: VariableDeclaration[544,613] kind="var"
    declarations: VariableDeclarator[548,612]
      id: Identifier[548,552] name="read"
      init: CallExpression[555,612]
        callee: FunctionExpression[556,599]
          params: Identifier[566,570] name="part"
          body: BlockStatement[572,599]
            body: ReturnStatement[575,597]
              argument: TemplateLiteral[582,596]
                quasis[0]: TemplateElement[583,588] value={"raw":"read ","cooked":"read "}
                quasis[1]: TemplateElement[595,595] value={"raw":"","cooked":""} tail
                expressions: Identifier[590,594] name="part"
        arguments: CallExpression[601,611]
          callee: Identifier[601,606] name="value"
          arguments: Literal[607,610] value="e" raw="\"e\""
  body[6]: ExpressionStatement[614,644]
    expression: CallExpression[614,643]
      callee: MemberExpression[614,625]
        object: Identifier[614,621] name="console"
        property: Identifier[622,625] name="log"
      arguments[0]: CallExpression[626,636]
        callee: MemberExpression[626,634]
          object: Identifier[626,629] name="log"
          property: Identifier[630,634] name="join"
      arguments[1]: Identifier[638,642] name="read"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function value(name) {
  return {
    toString: function() {
      log.push(name);
      return name;
    }
  };
}
(
  function(first, second) {
    log.push("body");
    return `first ${first} then ${second ? "on" : "off"} and ${second}!`;
  }
)(value("a"), value("b"));
(
  function(part) {
    return log.push("arrow"), `<${part}>`;
  }
)(value("c"));
(
  function(part) {
    if (part) return `kept ${part}`;
    log.push("none");
  }
)(value("d"));
var read =
  function(part) {
    return `read ${part}`;
  }(value("e"));
console.log(log.join(), read);
```

## prints {"mode":"minify"}: code

```
var log=[];function value(name){return{toString:function(){log.push(name);return name}}}(function(first,second){log.push("body");return`first ${first} then ${second?"on":"off"} and ${second}!`})(value("a"),value("b"));(function(part){return log.push("arrow"),`<${part}>`})(value("c"));(function(part){if(part)return`kept ${part}`;log.push("none")})(value("d"));var read=function(part){return`read ${part}`}(value("e"));console.log(log.join(),read);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function value(name){return{toString:function(){return log.push(name),name}}}(function(first,second){log.push("body"),`${first}${second}`})(value("a"),value("b"));(function(part){log.push("arrow"),`${part}`})(value("c"));(function(part){if(part)return`${part}`;log.push("none")})(value("d"));var read=`read ${value("e")}`;console.log(log.join(),read);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function value(name){return{toString:function(){return log.push(name),name}}}(function(first,second){log.push(`body`),`${first}${second}`})(value(`a`),value(`b`));(function(part){log.push(`arrow`),`${part}`})(value(`c`));(function(part){if(part)return`${part}`;log.push(`none`)})(value(`d`));var read=`read ${value(`e`)}`;console.log(log.join(),read);
```

## prints {"mode":"copy"}: code

```
var log = [];
function value(name) {
	return {
		toString: function () {
			log.push(name);
			return name;
		}
	};
}
// Each call's value goes unread, so each template keeps only what converts.
(function (first, second) {
	log.push("body");
	return `first ${first} then ${second ? "on" : "off"} and ${second}!`;
})(value("a"), value("b"));
(function (part) {
	return (log.push("arrow"), `<${part}>`);
})(value("c"));
(function (part) {
	if (part) return `kept ${part}`;
	log.push("none");
})(value("d"));
// Read, the template keeps its text.
var read = (function (part) {
	return `read ${part}`;
})(value("e"));
console.log(log.join(), read);

```
