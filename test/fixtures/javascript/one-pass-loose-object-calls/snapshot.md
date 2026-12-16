## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,136|77,136|75,77]// function[137,145] name[146,151] ([151,152] )[152,153] {[154,155] }[155,156] function[157,165] name[166,177] ([177,178] )[178,179] {[180,181] return[183,189] name[190,195] ;[195,196] }[197,198] name[199,206] .[206,207] name[207,210] ([210,211] name[211,222] ([222,223] )[223,224] ==/!=/===/!==[225,228] name[229,240] ([240,241] )[241,242] )[242,243] ;[243,244] function[245,253] name[254,266] ([266,267] )[267,268] {[269,270] return[272,278] function[279,287] ([288,289] )[289,290] {[291,292] }[292,293] ;[293,294] }[295,296] name[297,304] .[304,305] name[305,308] ([308,309] name[309,321] ([321,322] )[322,323] ==/!=/===/!==[324,327] name[328,340] ([340,341] )[341,342] )[342,343] ;[343,344] var[345,348] name[349,353] =[354,355] num[356,357] ;[357,358] function[359,367] name[368,373] ([373,374] )[374,375] {[376,377] if[379,381] ([382,383] name[383,387] )[387,388] return[389,395] [[396,397] ][397,398] ;[398,399] }[400,401] name[402,409] .[409,410] name[410,413] ([413,414] name[414,419] ([419,420] )[420,421] ==/!=/===/!==[422,425] name[426,431] ([431,432] )[432,433] )[433,434] ;[434,435] function[436,444] name[445,456] ([456,457] )[457,458] {[459,460] return[462,468] null[469,473] ;[473,474] }[475,476] name[477,484] .[484,485] name[485,488] ([488,489] name[489,500] ([500,501] )[501,502] ==/!=/===/!==[503,506] name[507,512] ([512,513] )[513,514] ,[514,515] name[516,521] ([521,522] )[522,523] ==/!=/===/!==[524,527] name[528,539] ([539,540] )[540,541] )[541,542] ;[542,543] function[544,552] name[553,566] ([566,567] )[567,568] {[569,570] return[572,578] num[579,580] ;[580,581] }[582,583] name[584,591] .[591,592] name[592,595] ([595,596] name[596,609] ([609,610] )[610,611] ==/!=/===/!==[612,615] name[616,628] ([628,629] )[629,630] )[630,631] ;[631,632] end=633
```

## parses: tree

```
Program[0,633] sourceType="module"
  body[0]: FunctionDeclaration[137,156]
    id: Identifier[146,151] name="named"
    body: BlockStatement[154,156]
  body[1]: FunctionDeclaration[157,198]
    id: Identifier[166,177] name="returnsName"
    body: BlockStatement[180,198]
      body: ReturnStatement[183,196]
        argument: Identifier[190,195] name="named"
  body[2]: ExpressionStatement[199,244]
    expression: CallExpression[199,243]
      callee: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
      arguments: BinaryExpression[211,242] operator="==="
        left: CallExpression[211,224]
          callee: Identifier[211,222] name="returnsName"
        right: CallExpression[229,242]
          callee: Identifier[229,240] name="returnsName"
  body[3]: FunctionDeclaration[245,296]
    id: Identifier[254,266] name="returnsFresh"
    body: BlockStatement[269,296]
      body: ReturnStatement[272,294]
        argument: FunctionExpression[279,293]
          body: BlockStatement[291,293]
  body[4]: ExpressionStatement[297,344]
    expression: CallExpression[297,343]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments: BinaryExpression[309,342] operator="!=="
        left: CallExpression[309,323]
          callee: Identifier[309,321] name="returnsFresh"
        right: CallExpression[328,342]
          callee: Identifier[328,340] name="returnsFresh"
  body[5]: VariableDeclaration[345,358] kind="var"
    declarations: VariableDeclarator[349,357]
      id: Identifier[349,353] name="flag"
      init: Literal[356,357] value=0 raw="0"
  body[6]: FunctionDeclaration[359,401]
    id: Identifier[368,373] name="maybe"
    body: BlockStatement[376,401]
      body: IfStatement[379,399]
        test: Identifier[383,387] name="flag"
        consequent: ReturnStatement[389,399]
          argument: ArrayExpression[396,398]
  body[7]: ExpressionStatement[402,435]
    expression: CallExpression[402,434]
      callee: MemberExpression[402,413]
        object: Identifier[402,409] name="console"
        property: Identifier[410,413] name="log"
      arguments: BinaryExpression[414,433] operator="==="
        left: CallExpression[414,421]
          callee: Identifier[414,419] name="maybe"
        right: CallExpression[426,433]
          callee: Identifier[426,431] name="maybe"
  body[8]: FunctionDeclaration[436,476]
    id: Identifier[445,456] name="returnsNull"
    body: BlockStatement[459,476]
      body: ReturnStatement[462,474]
        argument: Literal[469,473] raw="null"
  body[9]: ExpressionStatement[477,543]
    expression: CallExpression[477,542]
      callee: MemberExpression[477,488]
        object: Identifier[477,484] name="console"
        property: Identifier[485,488] name="log"
      arguments[0]: BinaryExpression[489,514] operator="==="
        left: CallExpression[489,502]
          callee: Identifier[489,500] name="returnsNull"
        right: CallExpression[507,514]
          callee: Identifier[507,512] name="maybe"
      arguments[1]: BinaryExpression[516,541] operator="==="
        left: CallExpression[516,523]
          callee: Identifier[516,521] name="maybe"
        right: CallExpression[528,541]
          callee: Identifier[528,539] name="returnsNull"
  body[10]: FunctionDeclaration[544,583]
    id: Identifier[553,566] name="returnsNumber"
    body: BlockStatement[569,583]
      body: ReturnStatement[572,581]
        argument: Literal[579,580] value=1 raw="1"
  body[11]: ExpressionStatement[584,632]
    expression: CallExpression[584,631]
      callee: MemberExpression[584,595]
        object: Identifier[584,591] name="console"
        property: Identifier[592,595] name="log"
      arguments: BinaryExpression[596,630] operator="==="
        left: CallExpression[596,611]
          callee: Identifier[596,609] name="returnsNumber"
        right: CallExpression[616,630]
          callee: Identifier[616,628] name="returnsFresh"
```

## prints {"mode":"beautify"}: code

```
function named() {}
function returnsName() {
  return named;
}
console.log(returnsName() === returnsName());
function returnsFresh() {
  return function () {};
}
console.log(returnsFresh() !== returnsFresh());
var flag = 0;
function maybe() {
  if (flag) return [];
}
console.log(maybe() === maybe());
function returnsNull() {
  return null;
}
console.log(returnsNull() === maybe(), maybe() === returnsNull());
function returnsNumber() {
  return 1;
}
console.log(returnsNumber() === returnsFresh());
```

## prints {"mode":"minify"}: code

```
function named(){}function returnsName(){return named}console.log(returnsName()===returnsName());function returnsFresh(){return function(){}}console.log(returnsFresh()!==returnsFresh());var flag=0;function maybe(){if(flag)return[]}console.log(maybe()===maybe());function returnsNull(){return null}console.log(returnsNull()===maybe(),maybe()===returnsNull());function returnsNumber(){return 1}console.log(returnsNumber()===returnsFresh());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function named(){}function returnsName(){return named}console.log(returnsName()==returnsName());function returnsFresh(){return function(){}}console.log(returnsFresh()!=returnsFresh());function maybe(){}console.log(maybe()==maybe());function returnsNull(){return null}console.log(returnsNull()===maybe(),maybe()===returnsNull()),console.log(1===returnsFresh());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function named(){}function returnsName(){return named}console.log(returnsName()===returnsName());function returnsFresh(){return function(){}}console.log(returnsFresh()!==returnsFresh());var flag=0;function maybe(){if(flag)return[]}console.log(maybe()===maybe());function returnsNull(){return null}console.log(returnsNull()===maybe(),maybe()===returnsNull());function returnsNumber(){return 1}console.log(returnsNumber()===returnsFresh());
```

## prints {"mode":"copy"}: code

```
// Calls of functions returning only objects or nothing compare loosely as
// strictly; one returning `null` or a primitive keeps `===`.
function named() {}
function returnsName() {
	return named;
}
console.log(returnsName() === returnsName());
function returnsFresh() {
	return function () {};
}
console.log(returnsFresh() !== returnsFresh());
var flag = 0;
function maybe() {
	if (flag) return [];
}
console.log(maybe() === maybe());
function returnsNull() {
	return null;
}
console.log(returnsNull() === maybe(), maybe() === returnsNull());
function returnsNumber() {
	return 1;
}
console.log(returnsNumber() === returnsFresh());

```
