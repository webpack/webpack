## tokenizes: tokens

```
comment[0,71|2,71|0,2]// var[72,75] name[76,79] =[80,81] [[82,83] ][83,84] ;[84,85] function[86,94] name[95,98] ([98,99] name[99,104] )[104,105] {[106,107] name[109,112] .[112,113] name[113,117] ([117,118] string[118,123|119,122]="hit" +/-[124,125] name[126,132] ([132,133] name[133,138] )[138,139] )[139,140] ;[140,141] return[143,149] true[150,154] ;[154,155] }[156,157] function[158,166] name[167,172] ([172,173] name[173,178] )[178,179] {[180,181] name[183,186] .[186,187] name[187,191] ([191,192] string[192,199|193,198]="other" +/-[200,201] name[202,208] ([208,209] name[209,214] )[214,215] )[215,216] ;[216,217] return[219,225] false[226,231] ;[231,232] }[233,234] function[235,243] name[244,245] ([245,246] name[246,251] )[251,252] {[253,254] name[256,259] .[259,260] name[260,264] ([264,265] string[265,268|266,267]="a" )[268,269] ;[269,270] return[272,278] name[279,284] ==/!=/===/!==[285,288] num[289,290] ;[290,291] }[292,293] function[294,302] name[303,309] ([309,310] name[310,315] )[315,316] {[317,318] if[320,322] ([323,324] !/~[324,325] !/~[325,326] name[326,327] ([327,328] name[328,333] )[333,334] )[334,335] name[336,339] ([339,340] name[340,345] )[345,346] ;[346,347] }[348,349] function[350,358] name[359,365] ([365,366] name[366,371] )[371,372] {[373,374] if[376,378] ([379,380] !/~[380,381] !/~[381,382] name[382,383] ([383,384] name[384,389] )[389,390] )[390,391] return[392,398] ;[398,399] name[401,404] ([404,405] name[405,410] )[410,411] ;[411,412] }[413,414] function[415,423] name[424,429] ([429,430] name[430,435] )[435,436] {[437,438] if[440,442] ([443,444] !/~[444,445] !/~[445,446] name[446,447] ([447,448] name[448,453] )[453,454] )[454,455] return[456,462] ;[462,463] for[465,468] ([469,470] var[470,473] name[474,475] =[476,477] num[478,479] ;[479,480] name[481,482] </>/<=/>=[483,484] num[485,486] ;[486,487] name[488,489] ++/--[489,491] )[491,492] name[493,496] ([496,497] name[497,502] )[502,503] ;[503,504] }[505,506] function[507,515] name[516,523] ([523,524] name[524,529] )[529,530] {[531,532] if[534,536] ([537,538] !/~[538,539] !/~[539,540] name[540,541] ([541,542] name[542,547] )[547,548] )[548,549] name[550,553] ([553,554] name[554,559] )[559,560] ;[560,561] else[563,567] name[568,573] ([573,574] name[574,579] )[579,580] ;[580,581] }[582,583] [[584,585] null[585,589] ,[589,590] name[591,600] ,[600,601] num[602,603] ,[603,604] num[605,606] ,[606,607] string[608,610|609,609]="" ,[610,611] string[612,618|613,617]="text" ,[618,619] {[620,621] name[622,623] :[623,624] num[625,626] }[627,628] ,[628,629] true[630,634] ][634,635] .[635,636] name[636,643] ([643,644] function[644,652] ([653,654] name[654,659] )[659,660] {[661,662] name[664,667] .[667,668] name[668,672] ([672,673] name[673,679] ([679,680] name[680,686] ([686,687] name[687,692] )[692,693] )[693,694] )[694,695] ;[695,696] name[698,701] .[701,702] name[702,706] ([706,707] name[707,713] ([713,714] name[714,720] ([720,721] name[721,726] )[726,727] )[727,728] )[728,729] ;[729,730] name[732,735] .[735,736] name[736,740] ([740,741] name[741,747] ([747,748] name[748,753] ([753,754] name[754,759] )[759,760] )[760,761] )[761,762] ;[762,763] name[765,768] .[768,769] name[769,773] ([773,774] name[774,780] ([780,781] name[781,788] ([788,789] name[789,794] )[794,795] )[795,796] )[796,797] ;[797,798] }[799,800] )[800,801] ;[801,802] name[803,810] .[810,811] name[811,814] ([814,815] name[815,818] .[818,819] name[819,823] ([823,824] )[824,825] )[825,826] ;[826,827] end=828
```

## parses: tree

```
Program[0,828] sourceType="module"
  body[0]: VariableDeclaration[72,85] kind="var"
    declarations: VariableDeclarator[76,84]
      id: Identifier[76,79] name="log"
      init: ArrayExpression[82,84]
  body[1]: FunctionDeclaration[86,157]
    id: Identifier[95,98] name="hit"
    params: Identifier[99,104] name="value"
    body: BlockStatement[106,157]
      body[0]: ExpressionStatement[109,141]
        expression: CallExpression[109,140]
          callee: MemberExpression[109,117]
            object: Identifier[109,112] name="log"
            property: Identifier[113,117] name="push"
          arguments: BinaryExpression[118,139] operator="+"
            left: Literal[118,123] value="hit" raw="\"hit\""
            right: CallExpression[126,139]
              callee: Identifier[126,132] name="String"
              arguments: Identifier[133,138] name="value"
      body[1]: ReturnStatement[143,155]
        argument: Literal[150,154] value=true raw="true"
  body[2]: FunctionDeclaration[158,234]
    id: Identifier[167,172] name="other"
    params: Identifier[173,178] name="value"
    body: BlockStatement[180,234]
      body[0]: ExpressionStatement[183,217]
        expression: CallExpression[183,216]
          callee: MemberExpression[183,191]
            object: Identifier[183,186] name="log"
            property: Identifier[187,191] name="push"
          arguments: BinaryExpression[192,215] operator="+"
            left: Literal[192,199] value="other" raw="\"other\""
            right: CallExpression[202,215]
              callee: Identifier[202,208] name="String"
              arguments: Identifier[209,214] name="value"
      body[1]: ReturnStatement[219,232]
        argument: Literal[226,231] value=false raw="false"
  body[3]: FunctionDeclaration[235,293]
    id: Identifier[244,245] name="a"
    params: Identifier[246,251] name="value"
    body: BlockStatement[253,293]
      body[0]: ExpressionStatement[256,270]
        expression: CallExpression[256,269]
          callee: MemberExpression[256,264]
            object: Identifier[256,259] name="log"
            property: Identifier[260,264] name="push"
          arguments: Literal[265,268] value="a" raw="\"a\""
      body[1]: ReturnStatement[272,291]
        argument: BinaryExpression[279,290] operator="==="
          left: Identifier[279,284] name="value"
          right: Literal[289,290] value=1 raw="1"
  body[4]: FunctionDeclaration[294,349]
    id: Identifier[303,309] name="guards"
    params: Identifier[310,315] name="value"
    body: BlockStatement[317,349]
      body: IfStatement[320,347]
        test: UnaryExpression[324,334] prefix operator="!"
          argument: UnaryExpression[325,334] prefix operator="!"
            argument: CallExpression[326,334]
              callee: Identifier[326,327] name="a"
              arguments: Identifier[328,333] name="value"
        consequent: ExpressionStatement[336,347]
          expression: CallExpression[336,346]
            callee: Identifier[336,339] name="hit"
            arguments: Identifier[340,345] name="value"
  body[5]: FunctionDeclaration[350,414]
    id: Identifier[359,365] name="leaves"
    params: Identifier[366,371] name="value"
    body: BlockStatement[373,414]
      body[0]: IfStatement[376,399]
        test: UnaryExpression[380,390] prefix operator="!"
          argument: UnaryExpression[381,390] prefix operator="!"
            argument: CallExpression[382,390]
              callee: Identifier[382,383] name="a"
              arguments: Identifier[384,389] name="value"
        consequent: ReturnStatement[392,399]
      body[1]: ExpressionStatement[401,412]
        expression: CallExpression[401,411]
          callee: Identifier[401,404] name="hit"
          arguments: Identifier[405,410] name="value"
  body[6]: FunctionDeclaration[415,506]
    id: Identifier[424,429] name="loops"
    params: Identifier[430,435] name="value"
    body: BlockStatement[437,506]
      body[0]: IfStatement[440,463]
        test: UnaryExpression[444,454] prefix operator="!"
          argument: UnaryExpression[445,454] prefix operator="!"
            argument: CallExpression[446,454]
              callee: Identifier[446,447] name="a"
              arguments: Identifier[448,453] name="value"
        consequent: ReturnStatement[456,463]
      body[1]: ForStatement[465,504]
        init: VariableDeclaration[470,479] kind="var"
          declarations: VariableDeclarator[474,479]
            id: Identifier[474,475] name="i"
            init: Literal[478,479] value=0 raw="0"
        test: BinaryExpression[481,486] operator="<"
          left: Identifier[481,482] name="i"
          right: Literal[485,486] value=2 raw="2"
        update: UpdateExpression[488,491] operator="++"
          argument: Identifier[488,489] name="i"
        body: ExpressionStatement[493,504]
          expression: CallExpression[493,503]
            callee: Identifier[493,496] name="hit"
            arguments: Identifier[497,502] name="value"
  body[7]: FunctionDeclaration[507,583]
    id: Identifier[516,523] name="chooses"
    params: Identifier[524,529] name="value"
    body: BlockStatement[531,583]
      body: IfStatement[534,581]
        test: UnaryExpression[538,548] prefix operator="!"
          argument: UnaryExpression[539,548] prefix operator="!"
            argument: CallExpression[540,548]
              callee: Identifier[540,541] name="a"
              arguments: Identifier[542,547] name="value"
        consequent: ExpressionStatement[550,561]
          expression: CallExpression[550,560]
            callee: Identifier[550,553] name="hit"
            arguments: Identifier[554,559] name="value"
        alternate: ExpressionStatement[568,581]
          expression: CallExpression[568,580]
            callee: Identifier[568,573] name="other"
            arguments: Identifier[574,579] name="value"
  body[8]: ExpressionStatement[584,802]
    expression: CallExpression[584,801]
      callee: MemberExpression[584,643]
        object: ArrayExpression[584,635]
          elements[0]: Literal[585,589] raw="null"
          elements[1]: Identifier[591,600] name="undefined"
          elements[2]: Literal[602,603] value=0 raw="0"
          elements[3]: Literal[605,606] value=1 raw="1"
          elements[4]: Literal[608,610] raw="\"\""
          elements[5]: Literal[612,618] value="text" raw="\"text\""
          elements[6]: ObjectExpression[620,628]
            properties: Property[622,626] kind="init"
              key: Identifier[622,623] name="a"
              value: Literal[625,626] value=1 raw="1"
          elements[7]: Literal[630,634] value=true raw="true"
        property: Identifier[636,643] name="forEach"
      arguments: FunctionExpression[644,800]
        params: Identifier[654,659] name="value"
        body: BlockStatement[661,800]
          body[0]: ExpressionStatement[664,696]
            expression: CallExpression[664,695]
              callee: MemberExpression[664,672]
                object: Identifier[664,667] name="log"
                property: Identifier[668,672] name="push"
              arguments: CallExpression[673,694]
                callee: Identifier[673,679] name="String"
                arguments: CallExpression[680,693]
                  callee: Identifier[680,686] name="guards"
                  arguments: Identifier[687,692] name="value"
          body[1]: ExpressionStatement[698,730]
            expression: CallExpression[698,729]
              callee: MemberExpression[698,706]
                object: Identifier[698,701] name="log"
                property: Identifier[702,706] name="push"
              arguments: CallExpression[707,728]
                callee: Identifier[707,713] name="String"
                arguments: CallExpression[714,727]
                  callee: Identifier[714,720] name="leaves"
                  arguments: Identifier[721,726] name="value"
          body[2]: ExpressionStatement[732,763]
            expression: CallExpression[732,762]
              callee: MemberExpression[732,740]
                object: Identifier[732,735] name="log"
                property: Identifier[736,740] name="push"
              arguments: CallExpression[741,761]
                callee: Identifier[741,747] name="String"
                arguments: CallExpression[748,760]
                  callee: Identifier[748,753] name="loops"
                  arguments: Identifier[754,759] name="value"
          body[3]: ExpressionStatement[765,798]
            expression: CallExpression[765,797]
              callee: MemberExpression[765,773]
                object: Identifier[765,768] name="log"
                property: Identifier[769,773] name="push"
              arguments: CallExpression[774,796]
                callee: Identifier[774,780] name="String"
                arguments: CallExpression[781,795]
                  callee: Identifier[781,788] name="chooses"
                  arguments: Identifier[789,794] name="value"
  body[9]: ExpressionStatement[803,827]
    expression: CallExpression[803,826]
      callee: MemberExpression[803,814]
        object: Identifier[803,810] name="console"
        property: Identifier[811,814] name="log"
      arguments: CallExpression[815,825]
        callee: MemberExpression[815,823]
          object: Identifier[815,818] name="log"
          property: Identifier[819,823] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function hit(value) {
  log.push("hit" + String(value));
  return true;
}
function other(value) {
  log.push("other" + String(value));
  return false;
}
function a(value) {
  log.push("a");
  return value === 1;
}
function guards(value) {
  if (!!a(value)) hit(value);
}
function leaves(value) {
  if (!!a(value)) return;
  hit(value);
}
function loops(value) {
  if (!!a(value)) return;
  for (var i = 0; i < 2; i++) hit(value);
}
function chooses(value) {
  if (!!a(value)) hit(value); else other(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
  log.push(String(guards(value)));
  log.push(String(leaves(value)));
  log.push(String(loops(value)));
  log.push(String(chooses(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function hit(value){log.push("hit"+String(value));return true}function other(value){log.push("other"+String(value));return false}function a(value){log.push("a");return value===1}function guards(value){if(!!a(value))hit(value)}function leaves(value){if(!!a(value))return;hit(value)}function loops(value){if(!!a(value))return;for(var i=0;i<2;i++)hit(value)}function chooses(value){if(!!a(value))hit(value);else other(value)}[null,undefined,0,1,"","text",{a:1},true].forEach(function(value){log.push(String(guards(value)));log.push(String(leaves(value)));log.push(String(loops(value)));log.push(String(chooses(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function hit(e){return log.push("hit"+String(e)),!0}function other(e){return log.push("other"+String(e)),!1}function a(e){return log.push("a"),e===1}function guards(e){a(e)&&hit(e)}function leaves(e){a(e)||hit(e)}function loops(e){if(!a(e))for(var t=0;t<2;t++)hit(e)}function chooses(e){a(e)?hit(e):other(e)}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(e){log.push(String(guards(e))),log.push(String(leaves(e))),log.push(String(loops(e))),log.push(String(chooses(e)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var o=[];function r(r){return o.push("hit"+String(r)),!0}function t(r){return o.push("a"),r===1}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(a){o.push(String(function(o){t(o)&&r(o)}(a))),o.push(String(function(o){t(o)||r(o)}(a))),o.push(String(function(o){if(!t(o))for(var a=0;a<2;a++)r(o)}(a))),o.push(String(function(a){t(a)?r(a):o.push("other"+String(a))}(a)))}),console.log(o.join());
```

## prints {"mode":"copy"}: code

```
// `!!a(b)` prints `a(b)`, whose `(` is the call's, not one a `!` took.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function a(value) {
	log.push("a");
	return value === 1;
}
function guards(value) {
	if (!!a(value)) hit(value);
}
function leaves(value) {
	if (!!a(value)) return;
	hit(value);
}
function loops(value) {
	if (!!a(value)) return;
	for (var i = 0; i < 2; i++) hit(value);
}
function chooses(value) {
	if (!!a(value)) hit(value);
	else other(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(guards(value)));
	log.push(String(leaves(value)));
	log.push(String(loops(value)));
	log.push(String(chooses(value)));
});
console.log(log.join());

```
