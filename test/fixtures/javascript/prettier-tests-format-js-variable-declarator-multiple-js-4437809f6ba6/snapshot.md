## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] name[13,20] ([20,21] string[21,29|22,28]="assert" )[29,30] ,[30,31] name[34,40] =[41,42] name[43,50] ([50,51] string[51,62|52,61]="../lookup" )[62,63] ;[63,64] const[66,71] name[72,78] =[83,84] name[85,92] ([92,93] string[93,102|94,101]="elo-bar" )[102,103] ,[106,107] name[108,111] =[119,120] name[121,128] ([128,129] string[129,134|130,133]="foo" )[134,135] ,[138,139] name[140,150] =[151,152] name[153,160] ([160,161] string[161,174|162,173]="other-thing" )[174,175] ;[175,176] var[178,181] name[182,183] ,[183,184] name[185,186] ,[186,187] name[188,189] ;[189,190] name[192,195] name[196,216] ,[216,217] name[218,238] ,[238,239] name[240,260] ,[260,261] name[262,282] ;[282,283] for[285,288] ([289,290] var[290,293] name[294,295] =[296,297] num[298,299] ,[299,300] name[301,304] =[305,306] name[307,310] .[310,311] name[311,317] ;[317,318] name[319,320] </>/<=/>=[321,322] name[323,326] ;[326,327] name[328,329] ++/--[329,331] )[331,332] {[333,334] }[334,335] var[337,340] name[341,360] =[361,362] {[363,364] string[369,383|370,382]="%{itemIndex}" :[383,384] string[385,392|386,391]="index" ,[392,393] string[398,427|399,426]="%{itemContentMetaTextViews}" :[427,428] string[429,436|430,435]="views" }[439,440] ,[440,441] name[444,453] =[454,455] string[456,511|457,510]="<span class=\"item__content__meta__separator\">•</span>" ,[511,512] name[515,531] =[532,533] name[534,535] .[535,536] name[536,539] ([539,540] name[540,559] ,[559,560] function[561,569] ([569,570] name[570,575] ,[575,576] name[577,580] )[580,581] {[582,583] return[588,594] name[595,598] ;[598,599] }[602,603] )[603,604] ,[604,605] name[608,612] ;[612,613] end=614
```

## parses: tree

```
Program[0,614] sourceType="module"
  body[0]: VariableDeclaration[0,64] kind="var"
    declarations[0]: VariableDeclarator[4,30]
      id: Identifier[4,10] name="assert"
      init: CallExpression[13,30]
        callee: Identifier[13,20] name="require"
        arguments: Literal[21,29] value="assert" raw="'assert'"
    declarations[1]: VariableDeclarator[34,63]
      id: Identifier[34,40] name="lookup"
      init: CallExpression[43,63]
        callee: Identifier[43,50] name="require"
        arguments: Literal[51,62] value="../lookup" raw="'../lookup'"
  body[1]: VariableDeclaration[66,176] kind="const"
    declarations[0]: VariableDeclarator[72,103]
      id: Identifier[72,78] name="eloBar"
      init: CallExpression[85,103]
        callee: Identifier[85,92] name="require"
        arguments: Literal[93,102] value="elo-bar" raw="\"elo-bar\""
    declarations[1]: VariableDeclarator[108,135]
      id: Identifier[108,111] name="foo"
      init: CallExpression[121,135]
        callee: Identifier[121,128] name="require"
        arguments: Literal[129,134] value="foo" raw="\"foo\""
    declarations[2]: VariableDeclarator[140,175]
      id: Identifier[140,150] name="otherThing"
      init: CallExpression[153,175]
        callee: Identifier[153,160] name="require"
        arguments: Literal[161,174] value="other-thing" raw="\"other-thing\""
  body[2]: VariableDeclaration[178,190] kind="var"
    declarations[0]: VariableDeclarator[182,183]
      id: Identifier[182,183] name="a"
    declarations[1]: VariableDeclarator[185,186]
      id: Identifier[185,186] name="b"
    declarations[2]: VariableDeclarator[188,189]
      id: Identifier[188,189] name="c"
  body[3]: VariableDeclaration[192,283] kind="let"
    declarations[0]: VariableDeclarator[196,216]
      id: Identifier[196,216] name="superSuperSuperLong1"
    declarations[1]: VariableDeclarator[218,238]
      id: Identifier[218,238] name="superSuperSuperLong2"
    declarations[2]: VariableDeclarator[240,260]
      id: Identifier[240,260] name="superSuperSuperLong3"
    declarations[3]: VariableDeclarator[262,282]
      id: Identifier[262,282] name="superSuperSuperLong4"
  body[4]: ForStatement[285,335]
    init: VariableDeclaration[290,317] kind="var"
      declarations[0]: VariableDeclarator[294,299]
        id: Identifier[294,295] name="i"
        init: Literal[298,299] value=0 raw="0"
      declarations[1]: VariableDeclarator[301,317]
        id: Identifier[301,304] name="len"
        init: MemberExpression[307,317]
          object: Identifier[307,310] name="arr"
          property: Identifier[311,317] name="length"
    test: BinaryExpression[319,326] operator="<"
      left: Identifier[319,320] name="i"
      right: Identifier[323,326] name="len"
    update: UpdateExpression[328,331] operator="++"
      argument: Identifier[328,329] name="i"
    body: BlockStatement[333,335]
  body[5]: VariableDeclaration[337,613] kind="var"
    declarations[0]: VariableDeclarator[341,440]
      id: Identifier[341,360] name="templateTagsMapping"
      init: ObjectExpression[363,440]
        properties[0]: Property[369,392] kind="init"
          key: Literal[369,383] value="%{itemIndex}" raw="'%{itemIndex}'"
          value: Literal[385,392] value="index" raw="'index'"
        properties[1]: Property[398,436] kind="init"
          key: Literal[398,427] value="%{itemContentMetaTextViews}" raw="'%{itemContentMetaTextViews}'"
          value: Literal[429,436] value="views" raw="'views'"
    declarations[1]: VariableDeclarator[444,511]
      id: Identifier[444,453] name="separator"
      init: Literal[456,511] value="<span class=\"item__content__meta__separator\">•</span>" raw="'<span class=\"item__content__meta__separator\">•</span>'"
    declarations[2]: VariableDeclarator[515,604]
      id: Identifier[515,531] name="templateTagsList"
      init: CallExpression[534,604]
        callee: MemberExpression[534,539]
          object: Identifier[534,535] name="$"
          property: Identifier[536,539] name="map"
        arguments[0]: Identifier[540,559] name="templateTagsMapping"
        arguments[1]: FunctionExpression[561,603]
          params[0]: Identifier[570,575] name="value"
          params[1]: Identifier[577,580] name="key"
          body: BlockStatement[582,603]
            body: ReturnStatement[588,599]
              argument: Identifier[595,598] name="key"
    declarations[3]: VariableDeclarator[608,612]
      id: Identifier[608,612] name="data"
```

## prints {"mode":"beautify"}: code

```
var assert = require("assert"), lookup = require("../lookup");
const eloBar = require("elo-bar"),
foo = require("foo"),
otherThing = require("other-thing");
var a, b, c;
let superSuperSuperLong1,
superSuperSuperLong2,
superSuperSuperLong3,
superSuperSuperLong4;
for (var i = 0, len = arr.length; i < len; i++) {}
var templateTagsMapping =
  { "%{itemIndex}": "index", "%{itemContentMetaTextViews}": "views" },
separator = '<span class="item__content__meta__separator">•</span>',
templateTagsList =
  $.map(
    templateTagsMapping,
    function(value, key) {
      return key;
    }
  ),
data;
```

## prints {"mode":"minify"}: code

```
var assert=require("assert"),lookup=require("../lookup");const eloBar=require("elo-bar"),foo=require("foo"),otherThing=require("other-thing");var a,b,c;let superSuperSuperLong1,superSuperSuperLong2,superSuperSuperLong3,superSuperSuperLong4;for(var i=0,len=arr.length;i<len;i++){}var templateTagsMapping={"%{itemIndex}":"index","%{itemContentMetaTextViews}":"views"},separator='<span class="item__content__meta__separator">•</span>',templateTagsList=$.map(templateTagsMapping,function(value,key){return key}),data;
```

## prints {"mode":"copy"}: code

```
var assert = require('assert'),
  lookup = require('../lookup');

const eloBar     = require("elo-bar")
  , foo        = require("foo")
  , otherThing = require("other-thing");

var a, b, c;

let superSuperSuperLong1, superSuperSuperLong2, superSuperSuperLong3, superSuperSuperLong4;

for (var i = 0, len = arr.length; i < len; i++) {}

var templateTagsMapping = {
    '%{itemIndex}': 'index',
    '%{itemContentMetaTextViews}': 'views'
  },
  separator = '<span class="item__content__meta__separator">•</span>',
  templateTagsList = $.map(templateTagsMapping, function(value, key) {
    return key;
  }),
  data;

```
