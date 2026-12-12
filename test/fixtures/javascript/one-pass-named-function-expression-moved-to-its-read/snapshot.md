## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,23] )[23,24] {[25,26] var[28,31] name[32,41] =[42,43] function[44,52] name[53,62] ([62,63] name[63,64] )[64,65] {[66,67] return[70,76] name[77,78] .[78,79] name[79,87] ([87,88] num[88,89] )[89,90] .[90,91] name[91,97] ;[97,98] }[100,101] ;[101,102] var[104,107] name[108,118] =[119,120] function[121,129] name[130,140] ([140,141] name[141,142] )[142,143] {[144,145] return[148,154] name[155,159] .[159,160] name[160,164] ([164,165] name[165,174] ([174,175] name[175,176] )[176,177] /[178,179] num[180,181] )[181,182] ;[182,183] }[185,186] ;[186,187] var[189,192] name[193,202] =[203,204] function[205,213] name[214,223] ([223,224] name[224,225] )[225,226] {[227,228] return[231,237] name[238,239] </>/<=/>=[240,241] num[242,243] ?[244,245] name[246,255] ([255,256] name[256,257] +/-[258,259] num[260,261] )[261,262] +/-[263,264] num[265,266] :[267,268] num[269,270] ;[270,271] }[273,274] ;[274,275] var[277,280] name[281,285] =[286,287] function[288,296] name[297,301] ([301,302] )[302,303] {[304,305] return[308,314] name[315,319] ;[319,320] }[322,323] ;[323,324] name[326,333] .[333,334] name[334,339] =[340,341] function[342,350] ([351,352] name[352,357] )[357,358] {[359,360] return[363,369] name[370,380] ([380,381] name[381,386] )[386,387] ;[387,388] }[390,391] ;[391,392] name[394,401] .[401,402] name[402,407] =[408,409] function[410,418] ([419,420] name[420,425] )[425,426] {[427,428] return[431,437] name[438,447] ([447,448] name[448,453] )[453,454] ;[454,455] }[457,458] ;[458,459] name[461,468] .[468,469] name[469,473] =[474,475] function[476,484] ([485,486] )[486,487] {[488,489] return[492,498] name[499,503] ([503,504] )[504,505] ==/!=/===/!==[506,509] name[510,514] ;[514,515] }[517,518] ;[518,519] }[520,521] var[522,525] name[526,534] =[535,536] {[537,538] }[538,539] ;[539,540] name[541,547] ([547,548] name[548,556] )[556,557] ;[557,558] name[559,566] .[566,567] name[567,570] ([570,571] name[571,579] .[579,580] name[580,585] ([585,586] num[586,589] )[589,590] ,[590,591] name[592,600] .[600,601] name[601,606] ([606,607] num[607,608] )[608,609] ,[609,610] name[611,619] .[619,620] name[620,624] ([624,625] )[625,626] )[626,627] ;[627,628] end=629
```

## parses: tree

```
Program[0,629] sourceType="module"
  body[0]: FunctionDeclaration[0,521]
    id: Identifier[9,15] name="module"
    params: Identifier[16,23] name="exports"
    body: BlockStatement[25,521]
      body[0]: VariableDeclaration[28,102] kind="var"
        declarations: VariableDeclarator[32,101]
          id: Identifier[32,41] name="countBits"
          init: FunctionExpression[44,101]
            id: Identifier[53,62] name="countBits"
            params: Identifier[63,64] name="x"
            body: BlockStatement[66,101]
              body: ReturnStatement[70,98]
                argument: MemberExpression[77,97]
                  object: CallExpression[77,90]
                    callee: MemberExpression[77,87]
                      object: Identifier[77,78] name="x"
                      property: Identifier[79,87] name="toString"
                    arguments: Literal[88,89] value=2 raw="2"
                  property: Identifier[91,97] name="length"
      body[1]: VariableDeclaration[104,187] kind="var"
        declarations: VariableDeclarator[108,186]
          id: Identifier[108,118] name="countBytes"
          init: FunctionExpression[121,186]
            id: Identifier[130,140] name="countBytes"
            params: Identifier[141,142] name="x"
            body: BlockStatement[144,186]
              body: ReturnStatement[148,183]
                argument: CallExpression[155,182]
                  callee: MemberExpression[155,164]
                    object: Identifier[155,159] name="Math"
                    property: Identifier[160,164] name="ceil"
                  arguments: BinaryExpression[165,181] operator="/"
                    left: CallExpression[165,177]
                      callee: Identifier[165,174] name="countBits"
                      arguments: Identifier[175,176] name="x"
                    right: Literal[180,181] value=8 raw="8"
      body[2]: VariableDeclaration[189,275] kind="var"
        declarations: VariableDeclarator[193,274]
          id: Identifier[193,202] name="recursive"
          init: FunctionExpression[205,274]
            id: Identifier[214,223] name="recursive"
            params: Identifier[224,225] name="x"
            body: BlockStatement[227,274]
              body: ReturnStatement[231,271]
                argument: ConditionalExpression[238,270]
                  test: BinaryExpression[238,243] operator=">"
                    left: Identifier[238,239] name="x"
                    right: Literal[242,243] value=0 raw="0"
                  consequent: BinaryExpression[246,266] operator="+"
                    left: CallExpression[246,262]
                      callee: Identifier[246,255] name="recursive"
                      arguments: BinaryExpression[256,261] operator="-"
                        left: Identifier[256,257] name="x"
                        right: Literal[260,261] value=1 raw="1"
                    right: Literal[265,266] value=1 raw="1"
                  alternate: Literal[269,270] value=0 raw="0"
      body[3]: VariableDeclaration[277,324] kind="var"
        declarations: VariableDeclarator[281,323]
          id: Identifier[281,285] name="self"
          init: FunctionExpression[288,323]
            id: Identifier[297,301] name="self"
            body: BlockStatement[304,323]
              body: ReturnStatement[308,320]
                argument: Identifier[315,319] name="self"
      body[4]: ExpressionStatement[326,392]
        expression: AssignmentExpression[326,391] operator="="
          left: MemberExpression[326,339]
            object: Identifier[326,333] name="exports"
            property: Identifier[334,339] name="bytes"
          right: FunctionExpression[342,391]
            params: Identifier[352,357] name="value"
            body: BlockStatement[359,391]
              body: ReturnStatement[363,388]
                argument: CallExpression[370,387]
                  callee: Identifier[370,380] name="countBytes"
                  arguments: Identifier[381,386] name="value"
      body[5]: ExpressionStatement[394,459]
        expression: AssignmentExpression[394,458] operator="="
          left: MemberExpression[394,407]
            object: Identifier[394,401] name="exports"
            property: Identifier[402,407] name="depth"
          right: FunctionExpression[410,458]
            params: Identifier[420,425] name="value"
            body: BlockStatement[427,458]
              body: ReturnStatement[431,455]
                argument: CallExpression[438,454]
                  callee: Identifier[438,447] name="recursive"
                  arguments: Identifier[448,453] name="value"
      body[6]: ExpressionStatement[461,519]
        expression: AssignmentExpression[461,518] operator="="
          left: MemberExpression[461,473]
            object: Identifier[461,468] name="exports"
            property: Identifier[469,473] name="same"
          right: FunctionExpression[476,518]
            body: BlockStatement[488,518]
              body: ReturnStatement[492,515]
                argument: BinaryExpression[499,514] operator="==="
                  left: CallExpression[499,505]
                    callee: Identifier[499,503] name="self"
                  right: Identifier[510,514] name="self"
  body[1]: VariableDeclaration[522,540] kind="var"
    declarations: VariableDeclarator[526,539]
      id: Identifier[526,534] name="exported"
      init: ObjectExpression[537,539]
  body[2]: ExpressionStatement[541,558]
    expression: CallExpression[541,557]
      callee: Identifier[541,547] name="module"
      arguments: Identifier[548,556] name="exported"
  body[3]: ExpressionStatement[559,628]
    expression: CallExpression[559,627]
      callee: MemberExpression[559,570]
        object: Identifier[559,566] name="console"
        property: Identifier[567,570] name="log"
      arguments[0]: CallExpression[571,590]
        callee: MemberExpression[571,585]
          object: Identifier[571,579] name="exported"
          property: Identifier[580,585] name="bytes"
        arguments: Literal[586,589] value=300 raw="300"
      arguments[1]: CallExpression[592,609]
        callee: MemberExpression[592,606]
          object: Identifier[592,600] name="exported"
          property: Identifier[601,606] name="depth"
        arguments: Literal[607,608] value=3 raw="3"
      arguments[2]: CallExpression[611,626]
        callee: MemberExpression[611,624]
          object: Identifier[611,619] name="exported"
          property: Identifier[620,624] name="same"
```

## prints {"mode":"beautify"}: code

```
function module(exports) {
  var countBits =
    function countBits(x) {
      return x.toString(2).length;
    };
  var countBytes =
    function countBytes(x) {
      return Math.ceil(countBits(x) / 8);
    };
  var recursive =
    function recursive(x) {
      return x > 0 ? recursive(x - 1) + 1 : 0;
    };
  var self =
    function self() {
      return self;
    };
  exports.bytes =
    function(value) {
      return countBytes(value);
    };
  exports.depth =
    function(value) {
      return recursive(value);
    };
  exports.same =
    function() {
      return self() === self;
    };
}
var exported = {};
module(exported);
console.log(exported.bytes(300), exported.depth(3), exported.same());
```

## prints {"mode":"minify"}: code

```
function module(exports){var countBits=function countBits(x){return x.toString(2).length};var countBytes=function countBytes(x){return Math.ceil(countBits(x)/8)};var recursive=function recursive(x){return x>0?recursive(x-1)+1:0};var self=function self(){return self};exports.bytes=function(value){return countBytes(value)};exports.depth=function(value){return recursive(value)};exports.same=function(){return self()===self}}var exported={};module(exported);console.log(exported.bytes(300),exported.depth(3),exported.same());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function module(exports){var recursive=function recursive(x){return x>0?recursive(x-1)+1:0},self=function self(){return self};exports.bytes=function(value){return Math.ceil(value.toString(2).length/8)},exports.depth=function(value){return recursive(value)},exports.same=function(){return self()===self}}var exported={};module(exported),console.log(exported.bytes(300),exported.depth(3),exported.same());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function module(e){var t=function e(t){return t>0?e(t-1)+1:0},r=function e(){return e};e.bytes=function(e){return Math.ceil(e.toString(2).length/8)},e.depth=function(e){return t(e)},e.same=function(){return r()===r}}var exported={};module(exported),console.log(exported.bytes(300),exported.depth(3),exported.same());
```

## prints {"mode":"copy"}: code

```
function module(exports) {
	var countBits = function countBits(x) {
		return x.toString(2).length;
	};
	var countBytes = function countBytes(x) {
		return Math.ceil(countBits(x) / 8);
	};
	var recursive = function recursive(x) {
		return x > 0 ? recursive(x - 1) + 1 : 0;
	};
	var self = function self() {
		return self;
	};
	exports.bytes = function (value) {
		return countBytes(value);
	};
	exports.depth = function (value) {
		return recursive(value);
	};
	exports.same = function () {
		return self() === self;
	};
}
var exported = {};
module(exported);
console.log(exported.bytes(300), exported.depth(3), exported.same());

```
