## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,22] =[23,24] function[25,33] ([34,35] name[35,39] )[39,40] {[41,42] name[44,47] .[47,48] name[48,52] ([52,53] name[53,57] )[57,58] ;[58,59] return[61,67] name[68,72] ;[72,73] }[74,75] ;[75,76] ([77,78] class[78,83] {[84,85] name[87,93] name[94,97] =[98,99] name[100,104] ([104,105] string[105,112|106,111]="value" )[112,113] ;[113,114] [[116,117] name[117,121] ([121,122] string[122,130|123,129]="method" )[130,131] ][131,132] ([132,133] )[133,134] {[135,136] }[136,137] [[139,140] name[140,144] ([144,145] string[145,152|146,151]="field" )[152,153] ][153,154] =[155,156] num[157,158] ;[158,159] }[160,161] )[161,162] ;[162,163] ([164,165] class[165,170] {[171,172] name[174,180] name[181,184] =[185,186] {[187,188] }[188,189] [[189,190] name[190,194] ([194,195] string[195,203|196,202]="object" )[203,204] ][204,205] ;[205,206] }[207,208] )[208,209] ;[209,210] ([211,212] class[212,217] {[218,219] name[221,227] name[228,231] =[232,233] this[234,238] .[238,239] name[239,243] ;[243,244] }[245,246] )[246,247] ;[247,248] ([249,250] class[250,255] name[256,261] {[262,263] name[265,271] name[272,275] =[276,277] name[278,283] .[283,284] name[284,288] ;[288,289] }[290,291] )[291,292] ;[292,293] ([294,295] class[295,300] {[301,302] name[304,310] name[311,314] =[315,316] ([317,318] name[318,321] .[321,322] name[322,329] =[330,331] num[332,333] )[333,334] ;[334,335] }[336,337] )[337,338] ;[338,339] name[340,347] .[347,348] name[348,351] ([351,352] name[352,355] .[355,356] name[356,360] ([360,361] )[361,362] )[362,363] ;[363,364] comment[365,429|367,429|365,367]// function[430,438] name[439,449] ([449,450] name[450,456] )[456,457] {[458,459] ([461,462] class[462,467] {[468,469] privateId[472,474|473,474]="x" =[475,476] num[477,478] ;[478,479] [[482,483] +/-[483,484] name[484,490] .[490,491] privateId[491,493|492,493]="x" ][493,494] ([494,495] )[495,496] {[497,498] }[498,499] }[501,502] )[502,503] ;[503,504] }[505,506] try[507,510] {[511,512] name[514,524] ([524,525] {[525,526] }[526,527] )[527,528] ;[528,529] }[530,531] catch[532,537] ([538,539] name[539,540] )[540,541] {[542,543] name[545,552] .[552,553] name[553,556] ([556,557] name[557,558] .[558,559] name[559,563] )[563,564] ;[564,565] }[566,567] comment[568,610|570,610|568,570]// function[611,619] name[620,638] ([638,639] name[639,645] )[645,646] {[647,648] string[650,662|651,661]="use strict" ;[662,663] class[665,670] name[671,677] {[678,679] privateId[682,684|683,684]="x" =[685,686] num[687,688] ;[688,689] [[692,693] +/-[693,694] name[694,700] .[700,701] privateId[701,703|702,703]="x" ][703,704] ([704,705] )[705,706] {[707,708] }[708,709] }[711,712] }[713,714] try[715,718] {[719,720] name[722,740] ([740,741] {[741,742] }[742,743] )[743,744] ;[744,745] }[746,747] catch[748,753] ([754,755] name[755,756] )[756,757] {[758,759] name[761,768] .[768,769] name[769,772] ([772,773] name[773,774] .[774,775] name[775,779] )[779,780] ;[780,781] }[782,783] end=784
```

## parses: tree

```
Program[0,784] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,76] kind="var"
    declarations: VariableDeclarator[18,75]
      id: Identifier[18,22] name="side"
      init: FunctionExpression[25,75]
        params: Identifier[35,39] name="name"
        body: BlockStatement[41,75]
          body[0]: ExpressionStatement[44,59]
            expression: CallExpression[44,58]
              callee: MemberExpression[44,52]
                object: Identifier[44,47] name="log"
                property: Identifier[48,52] name="push"
              arguments: Identifier[53,57] name="name"
          body[1]: ReturnStatement[61,73]
            argument: Identifier[68,72] name="name"
  body[2]: ExpressionStatement[77,163]
    expression: ClassExpression[78,161]
      body: ClassBody[84,161]
        body[0]: PropertyDefinition[87,114] static
          key: Identifier[94,97] name="foo"
          value: CallExpression[100,113]
            callee: Identifier[100,104] name="side"
            arguments: Literal[105,112] value="value" raw="\"value\""
        body[1]: MethodDefinition[116,137] computed kind="method"
          key: CallExpression[117,131]
            callee: Identifier[117,121] name="side"
            arguments: Literal[122,130] value="method" raw="\"method\""
          value: FunctionExpression[132,137]
            body: BlockStatement[135,137]
        body[2]: PropertyDefinition[139,159] computed
          key: CallExpression[140,153]
            callee: Identifier[140,144] name="side"
            arguments: Literal[145,152] value="field" raw="\"field\""
          value: Literal[157,158] value=4 raw="4"
  body[3]: ExpressionStatement[164,210]
    expression: ClassExpression[165,208]
      body: ClassBody[171,208]
        body: PropertyDefinition[174,206] static
          key: Identifier[181,184] name="foo"
          value: MemberExpression[187,205] computed
            object: ObjectExpression[187,189]
            property: CallExpression[190,204]
              callee: Identifier[190,194] name="side"
              arguments: Literal[195,203] value="object" raw="\"object\""
  body[4]: ExpressionStatement[211,248]
    expression: ClassExpression[212,246]
      body: ClassBody[218,246]
        body: PropertyDefinition[221,244] static
          key: Identifier[228,231] name="foo"
          value: MemberExpression[234,243]
            object: ThisExpression[234,238]
            property: Identifier[239,243] name="name"
  body[5]: ExpressionStatement[249,293]
    expression: ClassExpression[250,291]
      id: Identifier[256,261] name="Named"
      body: ClassBody[262,291]
        body: PropertyDefinition[265,289] static
          key: Identifier[272,275] name="foo"
          value: MemberExpression[278,288]
            object: Identifier[278,283] name="Named"
            property: Identifier[284,288] name="name"
  body[6]: ExpressionStatement[294,339]
    expression: ClassExpression[295,337]
      body: ClassBody[301,337]
        body: PropertyDefinition[304,335] static
          key: Identifier[311,314] name="foo"
          value: AssignmentExpression[318,333] operator="="
            left: MemberExpression[318,329]
              object: Identifier[318,321] name="log"
              property: Identifier[322,329] name="written"
            right: Literal[332,333] value=1 raw="1"
  body[7]: ExpressionStatement[340,364]
    expression: CallExpression[340,363]
      callee: MemberExpression[340,351]
        object: Identifier[340,347] name="console"
        property: Identifier[348,351] name="log"
      arguments: CallExpression[352,362]
        callee: MemberExpression[352,360]
          object: Identifier[352,355] name="log"
          property: Identifier[356,360] name="join"
  body[8]: FunctionDeclaration[430,506]
    id: Identifier[439,449] name="privateKey"
    params: Identifier[450,456] name="object"
    body: BlockStatement[458,506]
      body: ExpressionStatement[461,504]
        expression: ClassExpression[462,502]
          body: ClassBody[468,502]
            body[0]: PropertyDefinition[472,479]
              key: PrivateIdentifier[472,474] name="x"
              value: Literal[477,478] value=1 raw="1"
            body[1]: MethodDefinition[482,499] computed kind="method"
              key: UnaryExpression[483,493] prefix operator="+"
                argument: MemberExpression[484,493]
                  object: Identifier[484,490] name="object"
                  property: PrivateIdentifier[491,493] name="x"
              value: FunctionExpression[494,499]
                body: BlockStatement[497,499]
  body[9]: TryStatement[507,567]
    block: BlockStatement[511,531]
      body: ExpressionStatement[514,529]
        expression: CallExpression[514,528]
          callee: Identifier[514,524] name="privateKey"
          arguments: ObjectExpression[525,527]
    handler: CatchClause[532,567]
      param: Identifier[539,540] name="e"
      body: BlockStatement[542,567]
        body: ExpressionStatement[545,565]
          expression: CallExpression[545,564]
            callee: MemberExpression[545,556]
              object: Identifier[545,552] name="console"
              property: Identifier[553,556] name="log"
            arguments: MemberExpression[557,563]
              object: Identifier[557,558] name="e"
              property: Identifier[559,563] name="name"
  body[10]: FunctionDeclaration[611,714]
    id: Identifier[620,638] name="declaredPrivateKey"
    params: Identifier[639,645] name="object"
    body: BlockStatement[647,714]
      body[0]: ExpressionStatement[650,663] directive="use strict"
        expression: Literal[650,662] value="use strict" raw="\"use strict\""
      body[1]: ClassDeclaration[665,712]
        id: Identifier[671,677] name="Unread"
        body: ClassBody[678,712]
          body[0]: PropertyDefinition[682,689]
            key: PrivateIdentifier[682,684] name="x"
            value: Literal[687,688] value=1 raw="1"
          body[1]: MethodDefinition[692,709] computed kind="method"
            key: UnaryExpression[693,703] prefix operator="+"
              argument: MemberExpression[694,703]
                object: Identifier[694,700] name="object"
                property: PrivateIdentifier[701,703] name="x"
            value: FunctionExpression[704,709]
              body: BlockStatement[707,709]
  body[11]: TryStatement[715,783]
    block: BlockStatement[719,747]
      body: ExpressionStatement[722,745]
        expression: CallExpression[722,744]
          callee: Identifier[722,740] name="declaredPrivateKey"
          arguments: ObjectExpression[741,743]
    handler: CatchClause[748,783]
      param: Identifier[755,756] name="e"
      body: BlockStatement[758,783]
        body: ExpressionStatement[761,781]
          expression: CallExpression[761,780]
            callee: MemberExpression[761,772]
              object: Identifier[761,768] name="console"
              property: Identifier[769,772] name="log"
            arguments: MemberExpression[773,779]
              object: Identifier[773,774] name="e"
              property: Identifier[775,779] name="name"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var side =
  function(name) {
    log.push(name);
    return name;
  };
(
  class {
    static foo=side("value");
    [side("method")]() {}
    [side("field")]=4;
  }
);
(
  class {
    static foo={}[side("object")];
  }
);
(
  class {
    static foo=this.name;
  }
);
(
  class Named {
    static foo=Named.name;
  }
);
(
  class {
    static foo=log.written = 1;
  }
);
console.log(log.join());
function privateKey(object) {
  (
    class {
      #x=1;
      [+object.#x]() {}
    }
  );
}
try {
  privateKey({});
} catch (e) {
  console.log(e.name);
}
function declaredPrivateKey(object) {
  "use strict";
  class Unread {
    #x=1;
    [+object.#x]() {}
  }
}
try {
  declaredPrivateKey({});
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
var log=[];var side=function(name){log.push(name);return name};(class{static foo=side("value");[side("method")](){}[side("field")]=4});(class{static foo={}[side("object")]});(class{static foo=this.name});(class Named{static foo=Named.name});(class{static foo=log.written=1});console.log(log.join());function privateKey(object){(class{#x=1;[+object.#x](){}})}try{privateKey({})}catch(e){console.log(e.name)}function declaredPrivateKey(object){"use strict";class Unread{#x=1;[+object.#x](){}}}try{declaredPrivateKey({})}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var e=[],a=function(a){return e.push(a),a};(class{static foo=a("value");[a("method")](){}[a("field")]=4});(class{static foo={}[a("object")]});(class{static foo=this.name});(class e{static foo=e.name});(class{static foo=e.written=1});console.log(e.join());try{(function(e){(class{#e=1;[+e.#e](){}})})({})}catch(e){console.log(e.name)}try{(function(e){"use strict";class a{#e=1;[+e.#e](){}}})({})}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],side=function(name){return log.push(name),name};(class{static foo=side("value");[side("method")](){}[side("field")]=4});(class{static foo={}[side("object")]});(class{static foo=this.name});(class Named{static foo=Named.name});(class{static foo=log.written=1});console.log(log.join());function privateKey(object){(class{#x=1;[+object.#x](){}})}try{privateKey({})}catch(e){console.log(e.name)}function declaredPrivateKey(object){"use strict";class Unread{#x=1;[+object.#x](){}}}try{declaredPrivateKey({})}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var log=[],side=function(name){return log.push(name),name};(class{static foo=side("value");[side("method")](){}[side("field")]=4});(class{static foo={}[side("object")]});(class{static foo=this.name});(class Named{static foo=Named.name});(class{static foo=log.written=1});console.log(log.join());function privateKey(object){(class{#x=1;[+object.#x](){}})}try{privateKey({})}catch(e){console.log(e.name)}function declaredPrivateKey(object){"use strict";class Unread{#x=1;[+object.#x](){}}}try{declaredPrivateKey({})}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
var log = [];
var side = function (name) {
	log.push(name);
	return name;
};
(class {
	static foo = side("value");
	[side("method")]() {}
	[side("field")] = 4;
});
(class {
	static foo = {}[side("object")];
});
(class {
	static foo = this.name;
});
(class Named {
	static foo = Named.name;
});
(class {
	static foo = (log.written = 1);
});
console.log(log.join());
// A key reading a private name stays in the class declaring it.
function privateKey(object) {
	(class {
		#x = 1;
		[+object.#x]() {}
	});
}
try {
	privateKey({});
} catch (e) {
	console.log(e.name);
}
// So does one a strict declaration holds.
function declaredPrivateKey(object) {
	"use strict";
	class Unread {
		#x = 1;
		[+object.#x]() {}
	}
}
try {
	declaredPrivateKey({});
} catch (e) {
	console.log(e.name);
}

```
