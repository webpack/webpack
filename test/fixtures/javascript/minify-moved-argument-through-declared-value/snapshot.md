## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] }[11,12] ;[12,13] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] function[30,38] name[39,46] ([46,47] name[47,52] )[52,53] {[54,55] var[58,61] name[62,68] =[69,70] name[71,81] ([81,82] name[82,87] )[87,88] ;[88,89] return[92,98] name[99,105] ;[105,106] }[108,109] function[111,119] name[120,132] ([132,133] name[133,137] )[137,138] {[139,140] var[143,146] name[147,155] =[156,157] name[158,165] ([165,166] name[166,170] .[170,171] name[171,177] *[178,179] num[180,181] +/-[182,183] string[184,186|185,185]="" )[186,187] ;[187,188] return[191,197] [[198,199] name[199,207] ,[207,208] name[209,217] /[218,219] num[220,221] ][221,222] ;[222,223] }[225,226] function[228,236] name[237,247] ([247,248] name[248,253] )[253,254] {[255,256] var[259,262] name[263,269] =[270,271] name[272,282] ([282,283] name[283,288] )[288,289] ;[289,290] return[293,299] name[300,306] +/-[307,308] name[309,315] ;[315,316] }[318,319] name[321,324] .[324,325] name[325,332] =[333,334] {[335,336] name[337,349] ,[349,350] name[351,361] }[362,363] ;[363,364] }[365,366] )[366,367] ([367,368] )[368,369] ;[369,370] name[371,378] .[378,379] name[379,382] ([382,383] name[383,386] .[386,387] name[387,394] .[394,395] name[395,407] ([407,408] {[408,409] name[410,416] :[416,417] num[418,419] }[420,421] )[421,422] ,[422,423] name[424,427] .[427,428] name[428,435] .[435,436] name[436,446] ([446,447] string[447,450|448,449]="4" )[450,451] )[451,452] ;[452,453] end=454
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="out"
      init: ObjectExpression[10,12]
  body[1]: ExpressionStatement[14,370]
    expression: CallExpression[14,369]
      callee: FunctionExpression[15,366]
        body: BlockStatement[27,366]
          body[0]: FunctionDeclaration[30,109]
            id: Identifier[39,46] name="getSize"
            params: Identifier[47,52] name="value"
            body: BlockStatement[54,109]
              body[0]: VariableDeclaration[58,89] kind="var"
                declarations: VariableDeclarator[62,88]
                  id: Identifier[62,68] name="parsed"
                  init: CallExpression[71,88]
                    callee: Identifier[71,81] name="parseFloat"
                    arguments: Identifier[82,87] name="value"
              body[1]: ReturnStatement[92,106]
                argument: Identifier[99,105] name="parsed"
          body[1]: FunctionDeclaration[111,226]
            id: Identifier[120,132] name="createCircle"
            params: Identifier[133,137] name="info"
            body: BlockStatement[139,226]
              body[0]: VariableDeclaration[143,188] kind="var"
                declarations: VariableDeclarator[147,187]
                  id: Identifier[147,155] name="diameter"
                  init: CallExpression[158,187]
                    callee: Identifier[158,165] name="getSize"
                    arguments: BinaryExpression[166,186] operator="+"
                      left: BinaryExpression[166,181] operator="*"
                        left: MemberExpression[166,177]
                          object: Identifier[166,170] name="info"
                          property: Identifier[171,177] name="radius"
                        right: Literal[180,181] value=2 raw="2"
                      right: Literal[184,186] raw="\"\""
              body[1]: ReturnStatement[191,223]
                argument: ArrayExpression[198,222]
                  elements[0]: Identifier[199,207] name="diameter"
                  elements[1]: BinaryExpression[209,221] operator="/"
                    left: Identifier[209,217] name="diameter"
                    right: Literal[220,221] value=2 raw="2"
          body[2]: FunctionDeclaration[228,319]
            id: Identifier[237,247] name="readsTwice"
            params: Identifier[248,253] name="value"
            body: BlockStatement[255,319]
              body[0]: VariableDeclaration[259,290] kind="var"
                declarations: VariableDeclarator[263,289]
                  id: Identifier[263,269] name="parsed"
                  init: CallExpression[272,289]
                    callee: Identifier[272,282] name="parseFloat"
                    arguments: Identifier[283,288] name="value"
              body[1]: ReturnStatement[293,316]
                argument: BinaryExpression[300,315] operator="+"
                  left: Identifier[300,306] name="parsed"
                  right: Identifier[309,315] name="parsed"
          body[3]: ExpressionStatement[321,364]
            expression: AssignmentExpression[321,363] operator="="
              left: MemberExpression[321,332]
                object: Identifier[321,324] name="out"
                property: Identifier[325,332] name="exports"
              right: ObjectExpression[335,363]
                properties[0]: Property[337,349] shorthand kind="init"
                  key: Identifier[337,349] name="createCircle"
                  value: Identifier[337,349] name="createCircle"
                properties[1]: Property[351,361] shorthand kind="init"
                  key: Identifier[351,361] name="readsTwice"
                  value: Identifier[351,361] name="readsTwice"
  body[2]: ExpressionStatement[371,453]
    expression: CallExpression[371,452]
      callee: MemberExpression[371,382]
        object: Identifier[371,378] name="console"
        property: Identifier[379,382] name="log"
      arguments[0]: CallExpression[383,422]
        callee: MemberExpression[383,407]
          object: MemberExpression[383,394]
            object: Identifier[383,386] name="out"
            property: Identifier[387,394] name="exports"
          property: Identifier[395,407] name="createCircle"
        arguments: ObjectExpression[408,421]
          properties: Property[410,419] kind="init"
            key: Identifier[410,416] name="radius"
            value: Literal[418,419] value=3 raw="3"
      arguments[1]: CallExpression[424,451]
        callee: MemberExpression[424,446]
          object: MemberExpression[424,435]
            object: Identifier[424,427] name="out"
            property: Identifier[428,435] name="exports"
          property: Identifier[436,446] name="readsTwice"
        arguments: Literal[447,450] value="4" raw="\"4\""
```

## prints {"mode":"beautify"}: code

```
var out = {};
(
  function () {
    function getSize(value) {
      var parsed = parseFloat(value);
      return parsed;
    }
    function createCircle(info) {
      var diameter = getSize(info.radius * 2 + "");
      return [diameter, diameter / 2];
    }
    function readsTwice(value) {
      var parsed = parseFloat(value);
      return parsed + parsed;
    }
    out.exports = { createCircle: createCircle, readsTwice: readsTwice };
  }
)();
console.log(
  out.exports.createCircle({ radius: 3 }),
  out.exports.readsTwice("4")
);
```

## prints {"mode":"minify"}: code

```
var out={};(function(){function getSize(value){var parsed=parseFloat(value);return parsed}function createCircle(info){var diameter=getSize(info.radius*2+"");return[diameter,diameter/2]}function readsTwice(value){var parsed=parseFloat(value);return parsed+parsed}out.exports={createCircle:createCircle,readsTwice:readsTwice}})();console.log(out.exports.createCircle({radius:3}),out.exports.readsTwice("4"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var out={};out.exports={createCircle:function(info){var diameter=function(value){return parseFloat(value)}(info.radius*2+"");return[diameter,diameter/2]},readsTwice:function(value){var parsed=parseFloat(value);return parsed+parsed}},console.log(out.exports.createCircle({radius:3}),out.exports.readsTwice("4"));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var out={};out.exports={createCircle:function(info){var diameter=function(value){return parseFloat(value)}(info.radius*2+``);return[diameter,diameter/2]},readsTwice:function(value){var parsed=parseFloat(value);return parsed+parsed}},console.log(out.exports.createCircle({radius:3}),out.exports.readsTwice(`4`));
```

## prints {"mode":"copy"}: code

```
var out = {};
(function () {
	function getSize(value) {
		var parsed = parseFloat(value);
		return parsed;
	}
	function createCircle(info) {
		var diameter = getSize(info.radius * 2 + "");
		return [diameter, diameter / 2];
	}
	function readsTwice(value) {
		var parsed = parseFloat(value);
		return parsed + parsed;
	}
	out.exports = { createCircle, readsTwice };
})();
console.log(out.exports.createCircle({ radius: 3 }), out.exports.readsTwice("4"));

```
