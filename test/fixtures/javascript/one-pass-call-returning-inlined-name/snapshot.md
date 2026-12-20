## tokenizes: tokens

```
comment[0,81|2,81|0,2]// var[82,85] name[86,94] =[95,96] string[97,103|98,102]="PASS" ;[103,104] function[105,113] name[114,118] ([118,119] )[119,120] {[121,122] return[124,130] name[131,139] ;[139,140] }[141,142] ([143,144] function[144,152] ([153,154] )[154,155] {[156,157] var[159,162] name[163,171] =[172,173] string[174,180|175,179]="FAIL" ;[180,181] name[183,190] .[190,191] name[191,194] ([194,195] name[195,199] ([199,200] )[200,201] ,[201,202] name[203,211] )[211,212] ;[212,213] }[214,215] )[215,216] ([216,217] )[217,218] ;[218,219] var[220,223] name[224,229] =[230,231] num[232,233] ;[233,234] function[235,243] name[244,248] ([248,249] )[249,250] {[251,252] return[254,260] name[261,266] ;[266,267] }[268,269] ([270,271] function[271,279] ([280,281] )[281,282] {[283,284] var[286,289] name[290,295] =[296,297] num[298,299] ;[299,300] name[302,309] .[309,310] name[310,313] ([313,314] name[314,318] ([318,319] )[319,320] ,[320,321] name[322,326] ([326,327] )[327,328] ,[328,329] name[330,334] ([334,335] )[335,336] ,[336,337] name[338,342] ([342,343] )[343,344] ,[344,345] name[346,351] )[351,352] ;[352,353] }[354,355] )[355,356] ([356,357] )[357,358] ;[358,359] comment[360,408|362,408|360,362]// function[409,417] name[418,423] ([423,424] )[424,425] {[426,427] return[429,435] name[436,440] ;[440,441] }[442,443] function[444,452] name[453,459] ([459,460] )[460,461] {[462,463] var[465,468] name[469,473] =[474,475] string[476,483|477,482]="inner" ;[483,484] return[486,492] name[493,498] ([498,499] )[499,500] +/-[501,502] name[503,507] ;[507,508] }[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,529] ([529,530] )[530,531] )[531,532] ;[532,533] var[534,537] name[538,542] =[543,544] string[545,550|546,549]="set" ;[550,551] name[552,559] .[559,560] name[560,563] ([563,564] name[564,570] ([570,571] )[571,572] )[572,573] ;[573,574] var[575,578] name[579,586] =[587,588] num[589,590] ;[590,591] function[592,600] name[601,609] ([609,610] )[610,611] {[612,613] return[615,621] name[622,629] ;[629,630] }[631,632] ([633,634] function[634,642] ([643,644] )[644,645] {[646,647] var[649,652] name[653,660] =[661,662] num[663,664] ;[664,665] name[667,674] .[674,675] name[675,678] ([678,679] name[679,687] ([687,688] )[688,689] ,[689,690] name[691,698] )[698,699] ;[699,700] }[701,702] )[702,703] ([703,704] )[704,705] ;[705,706] name[707,714] =[715,716] num[717,718] ;[718,719] name[720,727] .[727,728] name[728,731] ([731,732] name[732,740] ([740,741] )[741,742] )[742,743] ;[743,744] end=745
```

## parses: tree

```
Program[0,745] sourceType="module"
  body[0]: VariableDeclaration[82,104] kind="var"
    declarations: VariableDeclarator[86,103]
      id: Identifier[86,94] name="greeting"
      init: Literal[97,103] value="PASS" raw="\"PASS\""
  body[1]: FunctionDeclaration[105,142]
    id: Identifier[114,118] name="read"
    body: BlockStatement[121,142]
      body: ReturnStatement[124,140]
        argument: Identifier[131,139] name="greeting"
  body[2]: ExpressionStatement[143,219]
    expression: CallExpression[143,218]
      callee: FunctionExpression[144,215]
        body: BlockStatement[156,215]
          body[0]: VariableDeclaration[159,181] kind="var"
            declarations: VariableDeclarator[163,180]
              id: Identifier[163,171] name="greeting"
              init: Literal[174,180] value="FAIL" raw="\"FAIL\""
          body[1]: ExpressionStatement[183,213]
            expression: CallExpression[183,212]
              callee: MemberExpression[183,194]
                object: Identifier[183,190] name="console"
                property: Identifier[191,194] name="log"
              arguments[0]: CallExpression[195,201]
                callee: Identifier[195,199] name="read"
              arguments[1]: Identifier[203,211] name="greeting"
  body[3]: VariableDeclaration[220,234] kind="var"
    declarations: VariableDeclarator[224,233]
      id: Identifier[224,229] name="count"
      init: Literal[232,233] value=7 raw="7"
  body[4]: FunctionDeclaration[235,269]
    id: Identifier[244,248] name="many"
    body: BlockStatement[251,269]
      body: ReturnStatement[254,267]
        argument: Identifier[261,266] name="count"
  body[5]: ExpressionStatement[270,359]
    expression: CallExpression[270,358]
      callee: FunctionExpression[271,355]
        body: BlockStatement[283,355]
          body[0]: VariableDeclaration[286,300] kind="var"
            declarations: VariableDeclarator[290,299]
              id: Identifier[290,295] name="count"
              init: Literal[298,299] value=0 raw="0"
          body[1]: ExpressionStatement[302,353]
            expression: CallExpression[302,352]
              callee: MemberExpression[302,313]
                object: Identifier[302,309] name="console"
                property: Identifier[310,313] name="log"
              arguments[0]: CallExpression[314,320]
                callee: Identifier[314,318] name="many"
              arguments[1]: CallExpression[322,328]
                callee: Identifier[322,326] name="many"
              arguments[2]: CallExpression[330,336]
                callee: Identifier[330,334] name="many"
              arguments[3]: CallExpression[338,344]
                callee: Identifier[338,342] name="many"
              arguments[4]: Identifier[346,351] name="count"
  body[6]: FunctionDeclaration[409,443]
    id: Identifier[418,423] name="early"
    body: BlockStatement[426,443]
      body: ReturnStatement[429,441]
        argument: Identifier[436,440] name="late"
  body[7]: FunctionDeclaration[444,510]
    id: Identifier[453,459] name="caller"
    body: BlockStatement[462,510]
      body[0]: VariableDeclaration[465,484] kind="var"
        declarations: VariableDeclarator[469,483]
          id: Identifier[469,473] name="late"
          init: Literal[476,483] value="inner" raw="\"inner\""
      body[1]: ReturnStatement[486,508]
        argument: BinaryExpression[493,507] operator="+"
          left: CallExpression[493,500]
            callee: Identifier[493,498] name="early"
          right: Identifier[503,507] name="late"
  body[8]: ExpressionStatement[511,533]
    expression: CallExpression[511,532]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments: CallExpression[523,531]
        callee: Identifier[523,529] name="caller"
  body[9]: VariableDeclaration[534,551] kind="var"
    declarations: VariableDeclarator[538,550]
      id: Identifier[538,542] name="late"
      init: Literal[545,550] value="set" raw="\"set\""
  body[10]: ExpressionStatement[552,574]
    expression: CallExpression[552,573]
      callee: MemberExpression[552,563]
        object: Identifier[552,559] name="console"
        property: Identifier[560,563] name="log"
      arguments: CallExpression[564,572]
        callee: Identifier[564,570] name="caller"
  body[11]: VariableDeclaration[575,591] kind="var"
    declarations: VariableDeclarator[579,590]
      id: Identifier[579,586] name="written"
      init: Literal[589,590] value=1 raw="1"
  body[12]: FunctionDeclaration[592,632]
    id: Identifier[601,609] name="changing"
    body: BlockStatement[612,632]
      body: ReturnStatement[615,630]
        argument: Identifier[622,629] name="written"
  body[13]: ExpressionStatement[633,706]
    expression: CallExpression[633,705]
      callee: FunctionExpression[634,702]
        body: BlockStatement[646,702]
          body[0]: VariableDeclaration[649,665] kind="var"
            declarations: VariableDeclarator[653,664]
              id: Identifier[653,660] name="written"
              init: Literal[663,664] value=2 raw="2"
          body[1]: ExpressionStatement[667,700]
            expression: CallExpression[667,699]
              callee: MemberExpression[667,678]
                object: Identifier[667,674] name="console"
                property: Identifier[675,678] name="log"
              arguments[0]: CallExpression[679,689]
                callee: Identifier[679,687] name="changing"
              arguments[1]: Identifier[691,698] name="written"
  body[14]: ExpressionStatement[707,719]
    expression: AssignmentExpression[707,718] operator="="
      left: Identifier[707,714] name="written"
      right: Literal[717,718] value=3 raw="3"
  body[15]: ExpressionStatement[720,744]
    expression: CallExpression[720,743]
      callee: MemberExpression[720,731]
        object: Identifier[720,727] name="console"
        property: Identifier[728,731] name="log"
      arguments: CallExpression[732,742]
        callee: Identifier[732,740] name="changing"
```

## prints {"mode":"beautify"}: code

```
var greeting = "PASS";
function read() {
  return greeting;
}
(
  function () {
    var greeting = "FAIL";
    console.log(read(), greeting);
  }
)();
var count = 7;
function many() {
  return count;
}
(
  function () {
    var count = 0;
    console.log(many(), many(), many(), many(), count);
  }
)();
function early() {
  return late;
}
function caller() {
  var late = "inner";
  return early() + late;
}
console.log(caller());
var late = "set";
console.log(caller());
var written = 1;
function changing() {
  return written;
}
(
  function () {
    var written = 2;
    console.log(changing(), written);
  }
)();
written = 3;
console.log(changing());
```

## prints {"mode":"minify"}: code

```
var greeting="PASS";function read(){return greeting}(function(){var greeting="FAIL";console.log(read(),greeting)})();var count=7;function many(){return count}(function(){var count=0;console.log(many(),many(),many(),many(),count)})();function early(){return late}function caller(){var late="inner";return early()+late}console.log(caller());var late="set";console.log(caller());var written=1;function changing(){return written}(function(){var written=2;console.log(changing(),written)})();written=3;console.log(changing());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("PASS","FAIL"),console.log(7,7,7,7,0);function early(){return late}function caller(){return early()+"inner"}console.log(caller());var late="set";console.log(caller());var written=1;function changing(){return written}console.log(changing(),2),written=3,console.log(changing());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var greeting="PASS";function read(){return greeting}console.log(read(),"FAIL");var count=7;function many(){return count}console.log(many(),many(),many(),many(),0);function early(){return late}function caller(){return early()+"inner"}console.log(caller());var late="set";console.log(caller());var written=1;function changing(){return written}console.log(changing(),2),written=3,console.log(changing());
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":true},"module":true}: code

```
console.log("PASS","FAIL"),console.log(7,7,7,7,0);function n(){return t}function e(){return n()+"inner"}console.log(e());var t="set";console.log(e());var r=1;function o(){return r}console.log(o(),2),r=3,console.log(o());
```

## prints {"mode":"copy"}: code

```
// A call of a function returning a name read as a constant prints that constant.
var greeting = "PASS";
function read() {
	return greeting;
}
(function () {
	var greeting = "FAIL";
	console.log(read(), greeting);
})();
var count = 7;
function many() {
	return count;
}
(function () {
	var count = 0;
	console.log(many(), many(), many(), many(), count);
})();
// Read before its `var` is set, the name stays.
function early() {
	return late;
}
function caller() {
	var late = "inner";
	return early() + late;
}
console.log(caller());
var late = "set";
console.log(caller());
var written = 1;
function changing() {
	return written;
}
(function () {
	var written = 2;
	console.log(changing(), written);
})();
written = 3;
console.log(changing());

```
