## tokenizes: tokens

```
try[0,3] {[4,5] class[7,12] name[13,24] extends[25,32] name[33,38] ([38,39] num[39,40] )[40,41] {[42,43] }[43,44] name[46,53] .[53,54] name[54,57] ([57,58] string[58,72|59,71]="missed array" )[72,73] ;[73,74] }[75,76] catch[77,82] ([83,84] name[84,89] )[89,90] {[91,92] name[94,101] .[101,102] name[102,105] ([105,106] name[106,111] .[111,112] name[112,116] )[116,117] ;[117,118] }[119,120] try[121,124] {[125,126] class[128,133] name[134,151] extends[152,159] [[160,161] name[161,166] ([166,167] num[167,168] )[168,169] ][169,170] [[170,171] num[171,172] ][172,173] {[174,175] }[175,176] name[178,185] .[185,186] name[186,189] ([189,190] string[190,211|191,210]="missed nested array" )[211,212] ;[212,213] }[214,215] catch[216,221] ([222,223] name[223,228] )[228,229] {[230,231] name[233,240] .[240,241] name[241,244] ([244,245] name[245,250] .[250,251] name[251,255] )[255,256] ;[256,257] }[258,259] try[260,263] {[264,265] class[267,272] name[273,285] extends[286,293] name[294,300] ([300,301] )[301,302] {[303,304] }[304,305] name[307,314] .[314,315] name[315,318] ([318,319] string[319,334|320,333]="missed object" )[334,335] ;[335,336] }[337,338] catch[339,344] ([345,346] name[346,351] )[351,352] {[353,354] name[356,363] .[363,364] name[364,367] ([367,368] name[368,373] .[373,374] name[374,378] )[378,379] ;[379,380] }[381,382] try[383,386] {[387,388] class[390,395] name[396,408] extends[409,416] name[417,423] ([423,424] num[424,425] )[425,426] {[427,428] }[428,429] name[431,438] .[438,439] name[439,442] ([442,443] string[443,458|444,457]="missed number" )[458,459] ;[459,460] }[461,462] catch[463,468] ([469,470] name[470,475] )[475,476] {[477,478] name[480,487] .[487,488] name[488,491] ([491,492] name[492,497] .[497,498] name[498,502] )[502,503] ;[503,504] }[505,506] class[507,512] name[513,523] extends[524,531] name[532,537] {[538,539] }[539,540] class[541,546] name[547,556] extends[557,564] null[565,569] {[570,571] }[571,572] class[573,578] name[579,592] extends[593,600] function[601,609] ([610,611] )[611,612] {[613,614] }[614,615] {[616,617] }[617,618] name[619,626] .[626,627] name[627,630] ([630,631] string[631,647|632,646]="valid heritage" )[647,648] ;[648,649] end=650
```

## parses: tree

```
Program[0,650] sourceType="module"
  body[0]: TryStatement[0,120]
    block: BlockStatement[4,76]
      body[0]: ClassDeclaration[7,44]
        id: Identifier[13,24] name="UnusedArray"
        superClass: CallExpression[33,41]
          callee: Identifier[33,38] name="Array"
          arguments: Literal[39,40] value=6 raw="6"
        body: ClassBody[42,44]
      body[1]: ExpressionStatement[46,74]
        expression: CallExpression[46,73]
          callee: MemberExpression[46,57]
            object: Identifier[46,53] name="console"
            property: Identifier[54,57] name="log"
          arguments: Literal[58,72] value="missed array" raw="\"missed array\""
    handler: CatchClause[77,120]
      param: Identifier[84,89] name="error"
      body: BlockStatement[91,120]
        body: ExpressionStatement[94,118]
          expression: CallExpression[94,117]
            callee: MemberExpression[94,105]
              object: Identifier[94,101] name="console"
              property: Identifier[102,105] name="log"
            arguments: MemberExpression[106,116]
              object: Identifier[106,111] name="error"
              property: Identifier[112,116] name="name"
  body[1]: TryStatement[121,259]
    block: BlockStatement[125,215]
      body[0]: ClassDeclaration[128,176]
        id: Identifier[134,151] name="UnusedNestedArray"
        superClass: MemberExpression[160,173] computed
          object: ArrayExpression[160,170]
            elements: CallExpression[161,169]
              callee: Identifier[161,166] name="Array"
              arguments: Literal[167,168] value=6 raw="6"
          property: Literal[171,172] value=0 raw="0"
        body: ClassBody[174,176]
      body[1]: ExpressionStatement[178,213]
        expression: CallExpression[178,212]
          callee: MemberExpression[178,189]
            object: Identifier[178,185] name="console"
            property: Identifier[186,189] name="log"
          arguments: Literal[190,211] value="missed nested array" raw="\"missed nested array\""
    handler: CatchClause[216,259]
      param: Identifier[223,228] name="error"
      body: BlockStatement[230,259]
        body: ExpressionStatement[233,257]
          expression: CallExpression[233,256]
            callee: MemberExpression[233,244]
              object: Identifier[233,240] name="console"
              property: Identifier[241,244] name="log"
            arguments: MemberExpression[245,255]
              object: Identifier[245,250] name="error"
              property: Identifier[251,255] name="name"
  body[2]: TryStatement[260,382]
    block: BlockStatement[264,338]
      body[0]: ClassDeclaration[267,305]
        id: Identifier[273,285] name="UnusedObject"
        superClass: CallExpression[294,302]
          callee: Identifier[294,300] name="Object"
        body: ClassBody[303,305]
      body[1]: ExpressionStatement[307,336]
        expression: CallExpression[307,335]
          callee: MemberExpression[307,318]
            object: Identifier[307,314] name="console"
            property: Identifier[315,318] name="log"
          arguments: Literal[319,334] value="missed object" raw="\"missed object\""
    handler: CatchClause[339,382]
      param: Identifier[346,351] name="error"
      body: BlockStatement[353,382]
        body: ExpressionStatement[356,380]
          expression: CallExpression[356,379]
            callee: MemberExpression[356,367]
              object: Identifier[356,363] name="console"
              property: Identifier[364,367] name="log"
            arguments: MemberExpression[368,378]
              object: Identifier[368,373] name="error"
              property: Identifier[374,378] name="name"
  body[3]: TryStatement[383,506]
    block: BlockStatement[387,462]
      body[0]: ClassDeclaration[390,429]
        id: Identifier[396,408] name="UnusedNumber"
        superClass: CallExpression[417,426]
          callee: Identifier[417,423] name="Number"
          arguments: Literal[424,425] value=0 raw="0"
        body: ClassBody[427,429]
      body[1]: ExpressionStatement[431,460]
        expression: CallExpression[431,459]
          callee: MemberExpression[431,442]
            object: Identifier[431,438] name="console"
            property: Identifier[439,442] name="log"
          arguments: Literal[443,458] value="missed number" raw="\"missed number\""
    handler: CatchClause[463,506]
      param: Identifier[470,475] name="error"
      body: BlockStatement[477,506]
        body: ExpressionStatement[480,504]
          expression: CallExpression[480,503]
            callee: MemberExpression[480,491]
              object: Identifier[480,487] name="console"
              property: Identifier[488,491] name="log"
            arguments: MemberExpression[492,502]
              object: Identifier[492,497] name="error"
              property: Identifier[498,502] name="name"
  body[4]: ClassDeclaration[507,540]
    id: Identifier[513,523] name="ValidArray"
    superClass: Identifier[532,537] name="Array"
    body: ClassBody[538,540]
  body[5]: ClassDeclaration[541,572]
    id: Identifier[547,556] name="ValidNull"
    superClass: Literal[565,569] raw="null"
    body: ClassBody[570,572]
  body[6]: ClassDeclaration[573,618]
    id: Identifier[579,592] name="ValidFunction"
    superClass: FunctionExpression[601,615]
      body: BlockStatement[613,615]
    body: ClassBody[616,618]
  body[7]: ExpressionStatement[619,649]
    expression: CallExpression[619,648]
      callee: MemberExpression[619,630]
        object: Identifier[619,626] name="console"
        property: Identifier[627,630] name="log"
      arguments: Literal[631,647] value="valid heritage" raw="\"valid heritage\""
```

## prints {"mode":"beautify"}: code

```
try {
  class UnusedArray extends(Array(6)){}
  console.log("missed array");
} catch (error) {
  console.log(error.name);
}
try {
  class UnusedNestedArray extends [Array(6)][0] {}
  console.log("missed nested array");
} catch (error) {
  console.log(error.name);
}
try {
  class UnusedObject extends(Object()){}
  console.log("missed object");
} catch (error) {
  console.log(error.name);
}
try {
  class UnusedNumber extends(Number(0)){}
  console.log("missed number");
} catch (error) {
  console.log(error.name);
}
class ValidArray extends Array {}
class ValidNull extends(null){}
class ValidFunction extends function () {} {}
console.log("valid heritage");
```

## prints {"mode":"minify"}: code

```
try{class UnusedArray extends(Array(6)){}console.log("missed array")}catch(error){console.log(error.name)}try{class UnusedNestedArray extends[Array(6)][0]{}console.log("missed nested array")}catch(error){console.log(error.name)}try{class UnusedObject extends(Object()){}console.log("missed object")}catch(error){console.log(error.name)}try{class UnusedNumber extends(Number(0)){}console.log("missed number")}catch(error){console.log(error.name)}class ValidArray extends Array{}class ValidNull extends(null){}class ValidFunction extends function(){}{}console.log("valid heritage");
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":false}: code

```
try{class UnusedArray extends([,,,,,,]){}console.log(`missed array`)}catch(error){console.log(error.name)}try{class UnusedNestedArray extends([,,,,,,]){}console.log(`missed nested array`)}catch(error){console.log(error.name)}try{console.log(`missed object`)}catch(error){console.log(error.name)}try{class UnusedNumber extends(0){}console.log(`missed number`)}catch(error){console.log(error.name)}console.log(`valid heritage`);
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":true}: code

```
try{class e extends([,,,,,,]){}console.log(`missed array`)}catch(e){console.log(e.name)}try{class e extends([,,,,,,]){}console.log(`missed nested array`)}catch(e){console.log(e.name)}try{console.log(`missed object`)}catch(e){console.log(e.name)}try{class e extends(0){}console.log(`missed number`)}catch(e){console.log(e.name)}console.log(`valid heritage`);
```

## prints {"mode":"copy"}: code

```
try {
	class UnusedArray extends Array(6) {}
	console.log("missed array");
} catch (error) {
	console.log(error.name);
}
try {
	class UnusedNestedArray extends [Array(6)][0] {}
	console.log("missed nested array");
} catch (error) {
	console.log(error.name);
}
try {
	class UnusedObject extends Object() {}
	console.log("missed object");
} catch (error) {
	console.log(error.name);
}
try {
	class UnusedNumber extends Number(0) {}
	console.log("missed number");
} catch (error) {
	console.log(error.name);
}
class ValidArray extends Array {}
class ValidNull extends null {}
class ValidFunction extends function () {} {}
console.log("valid heritage");

```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"pure_conversions":false},"mangle":false}: code

```
try{class UnusedArray extends([,,,,,,]){}console.log(`missed array`)}catch(error){console.log(error.name)}try{class UnusedNestedArray extends([,,,,,,]){}console.log(`missed nested array`)}catch(error){console.log(error.name)}try{class UnusedObject extends({}){}console.log(`missed object`)}catch(error){console.log(error.name)}try{class UnusedNumber extends(0){}console.log(`missed number`)}catch(error){console.log(error.name)}class ValidArray extends Array{}console.log(`valid heritage`);
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"pure_conversions":false},"mangle":true}: code

```
try{class e extends([,,,,,,]){}console.log(`missed array`)}catch(e){console.log(e.name)}try{class e extends([,,,,,,]){}console.log(`missed nested array`)}catch(e){console.log(e.name)}try{class e extends({}){}console.log(`missed object`)}catch(e){console.log(e.name)}try{class e extends(0){}console.log(`missed number`)}catch(e){console.log(e.name)}class e extends Array{}console.log(`valid heritage`);
```
