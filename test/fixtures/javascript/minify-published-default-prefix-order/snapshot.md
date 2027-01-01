## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,43|29,42]="number prefix" )[43,44] ;[44,45] return[47,53] num[54,55] ;[55,56] }[57,58] function[59,67] name[68,69] ([69,70] )[70,71] {[72,73] name[75,82] .[82,83] name[83,86] ([86,87] string[87,102|88,101]="string prefix" )[102,103] ;[103,104] return[106,112] string[113,119|114,118]="tail" ;[119,120] }[121,122] name[123,130] .[130,131] name[131,134] ([134,135] string[135,142|136,141]="later" ,[142,143] function[144,152] ([153,154] name[154,155] =[156,157] name[158,159] +/-[160,161] name[162,163] ([163,164] )[164,165] ,[165,166] name[167,168] =[169,170] num[171,172] )[172,173] {[174,175] return[177,183] name[184,185] ;[185,186] }[187,188] )[188,189] ;[189,190] name[191,198] .[198,199] name[199,202] ([202,203] string[203,209|204,208]="self" ,[209,210] function[211,219] ([220,221] name[221,222] =[223,224] name[225,226] +/-[227,228] name[229,230] ([230,231] )[231,232] )[232,233] {[234,235] return[237,243] name[244,245] ;[245,246] }[247,248] )[248,249] ;[249,250] name[251,258] .[258,259] name[259,262] ([262,263] string[263,271|264,270]="nested" ,[271,272] function[273,281] ([282,283] name[283,284] =[285,286] ([287,288] ([288,289] )[289,290] =>[291,293] name[294,295] )[295,296] ([296,297] )[297,298] +/-[299,300] name[301,302] ([302,303] )[303,304] ,[304,305] name[306,307] =[308,309] num[310,311] )[311,312] {[313,314] return[316,322] name[323,324] ;[324,325] }[326,327] )[327,328] ;[328,329] name[330,337] .[337,338] name[338,341] ([341,342] string[342,349|343,348]="right" ,[349,350] function[351,359] ([360,361] name[361,362] =[363,364] name[365,366] ([366,367] )[367,368] +/-[369,370] name[371,372] ,[372,373] name[374,375] =[376,377] num[378,379] )[379,380] {[381,382] return[384,390] name[391,392] ;[392,393] }[394,395] )[395,396] ;[396,397] name[398,405] .[405,406] name[406,409] ([409,410] string[410,419|411,418]="earlier" ,[419,420] function[421,429] ([430,431] name[431,432] =[433,434] num[435,436] ,[436,437] name[438,439] =[440,441] name[442,443] +/-[444,445] name[446,447] ([447,448] )[448,449] )[449,450] {[451,452] return[454,460] name[461,462] ;[462,463] }[464,465] )[465,466] ;[466,467] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="n"
    body: BlockStatement[13,58]
      body[0]: ExpressionStatement[16,45]
        expression: CallExpression[16,44]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,43] value="number prefix" raw="\"number prefix\""
      body[1]: ReturnStatement[47,56]
        argument: Literal[54,55] value=2 raw="2"
  body[1]: FunctionDeclaration[59,122]
    id: Identifier[68,69] name="s"
    body: BlockStatement[72,122]
      body[0]: ExpressionStatement[75,104]
        expression: CallExpression[75,103]
          callee: MemberExpression[75,86]
            object: Identifier[75,82] name="console"
            property: Identifier[83,86] name="log"
          arguments: Literal[87,102] value="string prefix" raw="\"string prefix\""
      body[1]: ReturnStatement[106,120]
        argument: Literal[113,119] value="tail" raw="\"tail\""
  body[2]: ExpressionStatement[123,190]
    expression: CallExpression[123,189]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments[0]: Literal[135,142] value="later" raw="\"later\""
      arguments[1]: FunctionExpression[144,188]
        params[0]: AssignmentPattern[154,165]
          left: Identifier[154,155] name="a"
          right: BinaryExpression[158,165] operator="+"
            left: Identifier[158,159] name="b"
            right: CallExpression[162,165]
              callee: Identifier[162,163] name="n"
        params[1]: AssignmentPattern[167,172]
          left: Identifier[167,168] name="b"
          right: Literal[171,172] value=0 raw="0"
        body: BlockStatement[174,188]
          body: ReturnStatement[177,186]
            argument: Identifier[184,185] name="a"
  body[3]: ExpressionStatement[191,250]
    expression: CallExpression[191,249]
      callee: MemberExpression[191,202]
        object: Identifier[191,198] name="console"
        property: Identifier[199,202] name="log"
      arguments[0]: Literal[203,209] value="self" raw="\"self\""
      arguments[1]: FunctionExpression[211,248]
        params: AssignmentPattern[221,232]
          left: Identifier[221,222] name="a"
          right: BinaryExpression[225,232] operator="+"
            left: Identifier[225,226] name="a"
            right: CallExpression[229,232]
              callee: Identifier[229,230] name="s"
        body: BlockStatement[234,248]
          body: ReturnStatement[237,246]
            argument: Identifier[244,245] name="a"
  body[4]: ExpressionStatement[251,329]
    expression: CallExpression[251,328]
      callee: MemberExpression[251,262]
        object: Identifier[251,258] name="console"
        property: Identifier[259,262] name="log"
      arguments[0]: Literal[263,271] value="nested" raw="\"nested\""
      arguments[1]: FunctionExpression[273,327]
        params[0]: AssignmentPattern[283,304]
          left: Identifier[283,284] name="a"
          right: BinaryExpression[287,304] operator="+"
            left: CallExpression[287,298]
              callee: ArrowFunctionExpression[288,295] expression
                body: Identifier[294,295] name="b"
            right: CallExpression[301,304]
              callee: Identifier[301,302] name="n"
        params[1]: AssignmentPattern[306,311]
          left: Identifier[306,307] name="b"
          right: Literal[310,311] value=0 raw="0"
        body: BlockStatement[313,327]
          body: ReturnStatement[316,325]
            argument: Identifier[323,324] name="a"
  body[5]: ExpressionStatement[330,397]
    expression: CallExpression[330,396]
      callee: MemberExpression[330,341]
        object: Identifier[330,337] name="console"
        property: Identifier[338,341] name="log"
      arguments[0]: Literal[342,349] value="right" raw="\"right\""
      arguments[1]: FunctionExpression[351,395]
        params[0]: AssignmentPattern[361,372]
          left: Identifier[361,362] name="a"
          right: BinaryExpression[365,372] operator="+"
            left: CallExpression[365,368]
              callee: Identifier[365,366] name="s"
            right: Identifier[371,372] name="b"
        params[1]: AssignmentPattern[374,379]
          left: Identifier[374,375] name="b"
          right: Literal[378,379] value=0 raw="0"
        body: BlockStatement[381,395]
          body: ReturnStatement[384,393]
            argument: Identifier[391,392] name="a"
  body[6]: ExpressionStatement[398,467]
    expression: CallExpression[398,466]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments[0]: Literal[410,419] value="earlier" raw="\"earlier\""
      arguments[1]: FunctionExpression[421,465]
        params[0]: AssignmentPattern[431,436]
          left: Identifier[431,432] name="b"
          right: Literal[435,436] value=1 raw="1"
        params[1]: AssignmentPattern[438,449]
          left: Identifier[438,439] name="a"
          right: BinaryExpression[442,449] operator="+"
            left: Identifier[442,443] name="b"
            right: CallExpression[446,449]
              callee: Identifier[446,447] name="n"
        body: BlockStatement[451,465]
          body: ReturnStatement[454,463]
            argument: Identifier[461,462] name="a"
```

## prints {"mode":"beautify"}: code

```
function n() {
  console.log("number prefix");
  return 2;
}
function s() {
  console.log("string prefix");
  return "tail";
}
console.log("later", function (a = b + n(), b = 0) {
  return a;
});
console.log("self", function (a = a + s()) {
  return a;
});
console.log("nested", function (a = (() => b)() + n(), b = 0) {
  return a;
});
console.log("right", function (a = s() + b, b = 0) {
  return a;
});
console.log("earlier", function (b = 1, a = b + n()) {
  return a;
});
```

## prints {"mode":"minify"}: code

```
function n(){console.log("number prefix");return 2}function s(){console.log("string prefix");return"tail"}console.log("later",function(a=b+n(),b=0){return a});console.log("self",function(a=a+s()){return a});console.log("nested",function(a=(()=>b)()+n(),b=0){return a});console.log("right",function(a=s()+b,b=0){return a});console.log("earlier",function(b=1,a=b+n()){return a});
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015}: code

```
function n(){return console.log(`number prefix`),2}function s(){return console.log(`string prefix`),`tail`}console.log(`later`,function(a=b+n(),b=0){return a}),console.log(`self`,function(a=a+s()){return a}),console.log(`nested`,function(a=b+n(),b=0){return a}),console.log(`right`,function(a=s()+b,b=0){return a}),console.log(`earlier`,function(b=1,a=b+n()){return a});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
function n(){return console.log("number prefix"),2}function s(){return console.log("string prefix"),"tail"}console.log("later",function(a=b+n(),b=0){return a}),console.log("self",function(a=a+s()){return a}),console.log("nested",function(a=b+n(),b=0){return a}),console.log("right",function(a=s()+b,b=0){return a}),console.log("earlier",function(b=1,a=b+n()){return a});
```

## prints {"mode":"minify","sourceType":"script","compress":{"defaults":false},"mangle":false}: code

```
function n(){console.log("number prefix");return 2}function s(){console.log("string prefix");return"tail"}console.log("later",function(a=b+n(),b=0){return a});console.log("self",function(a=a+s()){return a});console.log("nested",function(a=b+n(),b=0){return a});console.log("right",function(a=s()+b,b=0){return a});console.log("earlier",function(b=1,a=b+n()){return a});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
function n(){return console.log("number prefix"),2}function s(){return console.log("string prefix"),"tail"}console.log("later",function(o=e+n(),e=0){return o}),console.log("self",function(n=n+s()){return n}),console.log("nested",function(o=e+n(),e=0){return o}),console.log("right",function(n=s()+o,o=0){return n}),console.log("earlier",function(o=1,e=o+n()){return e});
```

## prints {"mode":"minify","sourceType":"script","compress":{"defaults":false},"mangle":true}: code

```
function n(){console.log("number prefix");return 2}function s(){console.log("string prefix");return"tail"}console.log("later",function(o=e+n(),e=0){return o});console.log("self",function(n=n+s()){return n});console.log("nested",function(o=e+n(),e=0){return o});console.log("right",function(n=s()+o,o=0){return n});console.log("earlier",function(o=1,e=o+n()){return e});
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":true}: code

```
function n(){console.log("number prefix");return 2}function s(){console.log("string prefix");return"tail"}console.log("later",function(o=e+n(),e=0){return o});console.log("self",function(n=n+s()){return n});console.log("nested",function(o=(()=>e)()+n(),e=0){return o});console.log("right",function(n=s()+o,o=0){return n});console.log("earlier",function(o=1,e=o+n()){return e});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
function n(){return console.log("number prefix"),2}function o(){return console.log("string prefix"),"tail"}console.log("later",function(o=e+n(),e=0){return o}),console.log("self",function(n=n+o()){return n}),console.log("nested",function(o=e+n(),e=0){return o}),console.log("right",function(n=o()+e,e=0){return n}),console.log("earlier",function(o=1,e=o+n()){return e});
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":false},"mangle":true}: code

```
function n(){console.log("number prefix");return 2}function o(){console.log("string prefix");return"tail"}console.log("later",function(o=e+n(),e=0){return o});console.log("self",function(n=n+o()){return n});console.log("nested",function(o=e+n(),e=0){return o});console.log("right",function(n=o()+e,e=0){return n});console.log("earlier",function(o=1,e=o+n()){return e});
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":true}: code

```
function n(){console.log("number prefix");return 2}function o(){console.log("string prefix");return"tail"}console.log("later",function(o=e+n(),e=0){return o});console.log("self",function(n=n+o()){return n});console.log("nested",function(o=(()=>e)()+n(),e=0){return o});console.log("right",function(n=o()+e,e=0){return n});console.log("earlier",function(o=1,e=o+n()){return e});
```

## prints {"mode":"copy"}: code

```
function n() {
	console.log("number prefix");
	return 2;
}
function s() {
	console.log("string prefix");
	return "tail";
}
console.log("later", function (a = b + n(), b = 0) {
	return a;
});
console.log("self", function (a = a + s()) {
	return a;
});
console.log("nested", function (a = (() => b)() + n(), b = 0) {
	return a;
});
console.log("right", function (a = s() + b, b = 0) {
	return a;
});
console.log("earlier", function (b = 1, a = b + n()) {
	return a;
});

```
