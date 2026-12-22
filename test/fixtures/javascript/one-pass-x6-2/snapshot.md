## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] }[14,15] ;[15,16] function[17,25] name[26,31] ([31,32] )[32,33] {[34,35] this[37,41] .[41,42] name[42,48] =[49,50] null[51,55] ;[55,56] }[57,58] name[59,64] .[64,65] name[65,74] .[74,75] name[75,79] =[80,81] function[82,90] ([91,92] name[92,98] )[98,99] {[100,101] name[103,110] .[110,111] name[111,114] ([114,115] string[115,121|116,120]="copy" )[121,122] ;[122,123] if[125,127] ([128,129] name[129,135] .[135,136] name[136,142] ==/!=/===/!==[143,146] name[147,156] )[156,157] this[158,162] .[162,163] name[163,169] =[170,171] name[172,178] .[178,179] name[179,180] ;[180,181] else[183,187] this[188,192] .[192,193] name[193,199] =[200,201] name[202,208] .[208,209] name[209,210] ;[210,211] return[213,219] this[220,224] ;[224,225] }[226,227] ;[227,228] function[229,237] name[238,243] ([243,244] name[244,247] ,[247,248] name[249,254] )[254,255] {[256,257] if[259,261] ([262,263] name[263,268] )[268,269] name[270,276] .[276,277] name[277,282] =[283,284] name[285,290] ;[290,291] else[293,297] name[298,304] .[304,305] name[305,310] =[311,312] name[313,316] ;[316,317] }[318,319] function[320,328] name[329,334] ([334,335] name[335,338] ,[338,339] name[340,345] )[345,346] {[347,348] if[350,352] ([353,354] name[354,359] )[359,360] name[361,367] .[367,368] name[368,373] =[374,375] name[376,381] ;[381,382] else[384,388] name[389,395] .[395,396] name[396,401] =[402,403] name[404,407] ;[407,408] if[410,412] ([413,414] name[414,419] )[419,420] name[421,427] .[427,428] name[428,433] _=[434,436] name[437,442] ;[442,443] else[445,449] name[450,456] .[456,457] name[457,462] _=[463,465] name[466,469] ;[469,470] }[471,472] var[473,476] name[477,482] =[483,484] new[485,488] name[489,494] ([494,495] )[495,496] .[496,497] name[497,501] ([501,502] {[502,503] name[504,510] :[510,511] [[512,513] num[513,514] ,[514,515] num[516,517] ][517,518] ,[518,519] name[520,521] :[521,522] num[523,524] }[525,526] )[526,527] ;[527,528] name[529,536] .[536,537] name[537,540] ([540,541] name[541,546] .[546,547] name[547,553] ,[553,554] new[555,558] name[559,564] ([564,565] )[565,566] .[566,567] name[567,571] ([571,572] {[572,573] name[574,575] :[575,576] num[577,578] }[579,580] )[580,581] .[581,582] name[582,588] )[588,589] ;[589,590] name[591,596] ([596,597] string[597,602|598,601]="key" ,[602,603] num[604,605] )[605,606] ;[606,607] name[608,615] .[615,616] name[616,619] ([619,620] name[620,626] .[626,627] name[627,632] )[632,633] ;[633,634] name[635,640] ([640,641] string[641,646|642,645]="key" ,[646,647] string[648,655|649,654]="value" )[655,656] ;[656,657] name[658,663] ([663,664] string[664,667|665,666]="a" ,[667,668] string[669,672|670,671]="b" )[672,673] ;[673,674] name[675,682] .[682,683] name[683,686] ([686,687] name[687,693] .[693,694] name[694,699] ,[699,700] name[701,707] .[707,708] name[708,713] )[713,714] ;[714,715] end=716
```

## parses: tree

```
Program[0,716] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="copied"
      init: ObjectExpression[13,15]
  body[1]: FunctionDeclaration[17,58]
    id: Identifier[26,31] name="Shape"
    body: BlockStatement[34,58]
      body: ExpressionStatement[37,56]
        expression: AssignmentExpression[37,55] operator="="
          left: MemberExpression[37,48]
            object: ThisExpression[37,41]
            property: Identifier[42,48] name="points"
          right: Literal[51,55] raw="null"
  body[2]: ExpressionStatement[59,228]
    expression: AssignmentExpression[59,227] operator="="
      left: MemberExpression[59,79]
        object: MemberExpression[59,74]
          object: Identifier[59,64] name="Shape"
          property: Identifier[65,74] name="prototype"
        property: Identifier[75,79] name="copy"
      right: FunctionExpression[82,227]
        params: Identifier[92,98] name="source"
        body: BlockStatement[100,227]
          body[0]: ExpressionStatement[103,123]
            expression: CallExpression[103,122]
              callee: MemberExpression[103,114]
                object: Identifier[103,110] name="console"
                property: Identifier[111,114] name="log"
              arguments: Literal[115,121] value="copy" raw="\"copy\""
          body[1]: IfStatement[125,211]
            test: BinaryExpression[129,156] operator="!=="
              left: MemberExpression[129,142]
                object: Identifier[129,135] name="source"
                property: Identifier[136,142] name="points"
              right: Identifier[147,156] name="undefined"
            consequent: ExpressionStatement[158,181]
              expression: AssignmentExpression[158,180] operator="="
                left: MemberExpression[158,169]
                  object: ThisExpression[158,162]
                  property: Identifier[163,169] name="points"
                right: MemberExpression[172,180]
                  object: Identifier[172,178] name="source"
                  property: Identifier[179,180] name="n"
            alternate: ExpressionStatement[188,211]
              expression: AssignmentExpression[188,210] operator="="
                left: MemberExpression[188,199]
                  object: ThisExpression[188,192]
                  property: Identifier[193,199] name="points"
                right: MemberExpression[202,210]
                  object: Identifier[202,208] name="source"
                  property: Identifier[209,210] name="s"
          body[2]: ReturnStatement[213,225]
            argument: ThisExpression[220,224]
  body[3]: FunctionDeclaration[229,319]
    id: Identifier[238,243] name="store"
    params[0]: Identifier[244,247] name="key"
    params[1]: Identifier[249,254] name="value"
    body: BlockStatement[256,319]
      body: IfStatement[259,317]
        test: Identifier[263,268] name="value"
        consequent: ExpressionStatement[270,291]
          expression: AssignmentExpression[270,290] operator="="
            left: MemberExpression[270,282]
              object: Identifier[270,276] name="copied"
              property: Identifier[277,282] name="value"
            right: Identifier[285,290] name="value"
        alternate: ExpressionStatement[298,317]
          expression: AssignmentExpression[298,316] operator="="
            left: MemberExpression[298,310]
              object: Identifier[298,304] name="copied"
              property: Identifier[305,310] name="value"
            right: Identifier[313,316] name="key"
  body[4]: FunctionDeclaration[320,472]
    id: Identifier[329,334] name="apart"
    params[0]: Identifier[335,338] name="key"
    params[1]: Identifier[340,345] name="value"
    body: BlockStatement[347,472]
      body[0]: IfStatement[350,408]
        test: Identifier[354,359] name="value"
        consequent: ExpressionStatement[361,382]
          expression: AssignmentExpression[361,381] operator="="
            left: MemberExpression[361,373]
              object: Identifier[361,367] name="copied"
              property: Identifier[368,373] name="value"
            right: Identifier[376,381] name="value"
        alternate: ExpressionStatement[389,408]
          expression: AssignmentExpression[389,407] operator="="
            left: MemberExpression[389,401]
              object: Identifier[389,395] name="copied"
              property: Identifier[396,401] name="other"
            right: Identifier[404,407] name="key"
      body[1]: IfStatement[410,470]
        test: Identifier[414,419] name="value"
        consequent: ExpressionStatement[421,443]
          expression: AssignmentExpression[421,442] operator="+="
            left: MemberExpression[421,433]
              object: Identifier[421,427] name="copied"
              property: Identifier[428,433] name="value"
            right: Identifier[437,442] name="value"
        alternate: ExpressionStatement[450,470]
          expression: AssignmentExpression[450,469] operator="+="
            left: MemberExpression[450,462]
              object: Identifier[450,456] name="copied"
              property: Identifier[457,462] name="value"
            right: Identifier[466,469] name="key"
  body[5]: VariableDeclaration[473,528] kind="var"
    declarations: VariableDeclarator[477,527]
      id: Identifier[477,482] name="shape"
      init: CallExpression[485,527]
        callee: MemberExpression[485,501]
          object: NewExpression[485,496]
            callee: Identifier[489,494] name="Shape"
          property: Identifier[497,501] name="copy"
        arguments: ObjectExpression[502,526]
          properties[0]: Property[504,518] kind="init"
            key: Identifier[504,510] name="points"
            value: ArrayExpression[512,518]
              elements[0]: Literal[513,514] value=1 raw="1"
              elements[1]: Literal[516,517] value=2 raw="2"
          properties[1]: Property[520,524] kind="init"
            key: Identifier[520,521] name="n"
            value: Literal[523,524] value=2 raw="2"
  body[6]: ExpressionStatement[529,590]
    expression: CallExpression[529,589]
      callee: MemberExpression[529,540]
        object: Identifier[529,536] name="console"
        property: Identifier[537,540] name="log"
      arguments[0]: MemberExpression[541,553]
        object: Identifier[541,546] name="shape"
        property: Identifier[547,553] name="points"
      arguments[1]: MemberExpression[555,588]
        object: CallExpression[555,581]
          callee: MemberExpression[555,571]
            object: NewExpression[555,566]
              callee: Identifier[559,564] name="Shape"
            property: Identifier[567,571] name="copy"
          arguments: ObjectExpression[572,580]
            properties: Property[574,578] kind="init"
              key: Identifier[574,575] name="s"
              value: Literal[577,578] value=3 raw="3"
        property: Identifier[582,588] name="points"
  body[7]: ExpressionStatement[591,607]
    expression: CallExpression[591,606]
      callee: Identifier[591,596] name="store"
      arguments[0]: Literal[597,602] value="key" raw="\"key\""
      arguments[1]: Literal[604,605] value=0 raw="0"
  body[8]: ExpressionStatement[608,634]
    expression: CallExpression[608,633]
      callee: MemberExpression[608,619]
        object: Identifier[608,615] name="console"
        property: Identifier[616,619] name="log"
      arguments: MemberExpression[620,632]
        object: Identifier[620,626] name="copied"
        property: Identifier[627,632] name="value"
  body[9]: ExpressionStatement[635,657]
    expression: CallExpression[635,656]
      callee: Identifier[635,640] name="store"
      arguments[0]: Literal[641,646] value="key" raw="\"key\""
      arguments[1]: Literal[648,655] value="value" raw="\"value\""
  body[10]: ExpressionStatement[658,674]
    expression: CallExpression[658,673]
      callee: Identifier[658,663] name="apart"
      arguments[0]: Literal[664,667] value="a" raw="\"a\""
      arguments[1]: Literal[669,672] value="b" raw="\"b\""
  body[11]: ExpressionStatement[675,715]
    expression: CallExpression[675,714]
      callee: MemberExpression[675,686]
        object: Identifier[675,682] name="console"
        property: Identifier[683,686] name="log"
      arguments[0]: MemberExpression[687,699]
        object: Identifier[687,693] name="copied"
        property: Identifier[694,699] name="value"
      arguments[1]: MemberExpression[701,713]
        object: Identifier[701,707] name="copied"
        property: Identifier[708,713] name="other"
```

## prints {"mode":"beautify"}: code

```
var copied = {};
function Shape() {
  this.points = null;
}
Shape.prototype.copy = function (source) {
  console.log("copy");
  if (source.points !== undefined) this.points = source.n; else this.points =
    source.s;
  return this;
};
function store(key, value) {
  if (value) copied.value = value; else copied.value = key;
}
function apart(key, value) {
  if (value) copied.value = value; else copied.other = key;
  if (value) copied.value += value; else copied.value += key;
}
var shape = (new Shape()).copy({ points: [1, 2], n: 2 });
console.log(shape.points, (new Shape()).copy({ s: 3 }).points);
store("key", 0);
console.log(copied.value);
store("key", "value");
apart("a", "b");
console.log(copied.value, copied.other);
```

## prints {"mode":"minify"}: code

```
var copied={};function Shape(){this.points=null}Shape.prototype.copy=function(source){console.log("copy");if(source.points!==undefined)this.points=source.n;else this.points=source.s;return this};function store(key,value){if(value)copied.value=value;else copied.value=key}function apart(key,value){if(value)copied.value=value;else copied.other=key;if(value)copied.value+=value;else copied.value+=key}var shape=(new Shape).copy({points:[1,2],n:2});console.log(shape.points,(new Shape).copy({s:3}).points);store("key",0);console.log(copied.value);store("key","value");apart("a","b");console.log(copied.value,copied.other);
```

## prints {"mode":"copy"}: code

```
var copied = {};
function Shape() {
	this.points = null;
}
Shape.prototype.copy = function (source) {
	console.log("copy");
	if (source.points !== undefined) this.points = source.n;
	else this.points = source.s;
	return this;
};
function store(key, value) {
	if (value) copied.value = value;
	else copied.value = key;
}
function apart(key, value) {
	if (value) copied.value = value;
	else copied.other = key;
	if (value) copied.value += value;
	else copied.value += key;
}
var shape = new Shape().copy({ points: [1, 2], n: 2 });
console.log(shape.points, new Shape().copy({ s: 3 }).points);
store("key", 0);
console.log(copied.value);
store("key", "value");
apart("a", "b");
console.log(copied.value, copied.other);

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var copied={};function Shape(){this.points=null}Shape.prototype.copy=function(source){return console.log("copy"),this.points=source.points!==void 0?source.n:source.s,this};function store(key,value){copied.value=value||key}function apart(key,value){value?copied.value=value:copied.other=key,value?copied.value+=value:copied.value+=key}var shape=(new Shape).copy({points:[1,2],n:2});console.log(shape.points,(new Shape).copy({s:3}).points),store("key",0),console.log(copied.value),store("key","value"),apart("a","b"),console.log(copied.value,copied.other);
```
