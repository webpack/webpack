## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[18,19] )[19,20] {[21,22] return[24,30] typeof[31,37] name[38,39] +/-[40,41] ([42,43] string[43,48|44,47]="in " +/-[49,50] name[51,52] )[52,53] ;[53,54] }[55,56] function[57,65] name[66,72] ([72,73] name[73,74] ,[74,75] name[76,77] )[77,78] {[79,80] return[82,88] typeof[89,95] name[96,97] ([97,98] )[98,99] +/-[100,101] ([102,103] string[103,108|104,107]="in " +/-[109,110] name[111,112] ([112,113] )[113,114] )[114,115] ;[115,116] }[117,118] function[119,127] name[128,134] ([134,135] name[135,136] ,[136,137] name[138,139] )[139,140] {[141,142] return[144,150] name[151,152] +/-[153,154] string[155,161|156,160]=" is " +/-[162,163] ([164,165] string[165,170|166,169]="in " +/-[171,172] name[173,174] )[174,175] ;[175,176] }[177,178] function[179,187] name[188,194] ([194,195] name[195,196] ,[196,197] name[198,199] )[199,200] {[201,202] return[204,210] name[211,212] +/-[213,214] string[215,222|216,221]="say \"" +/-[223,224] ([225,226] string[226,233|227,232]="it's " +/-[234,235] name[236,237] )[237,238] ;[238,239] }[240,241] function[242,250] name[251,256] ([256,257] name[257,258] ,[258,259] name[260,261] ,[261,262] name[263,264] )[264,265] {[266,267] return[269,275] typeof[276,282] name[283,284] +/-[285,286] ([287,288] string[288,293|289,292]="in " +/-[294,295] name[296,297] +/-[298,299] string[300,303|301,302]="!" +/-[304,305] name[306,307] )[307,308] ;[308,309] }[310,311] function[312,320] name[321,327] ([327,328] name[328,329] ,[329,330] name[331,332] )[332,333] {[334,335] return[337,343] typeof[344,350] name[351,352] +/-[353,354] ([355,356] string[356,361|357,360]="in " +/-[362,363] ([364,365] name[365,366] +/-[367,368] num[369,370] )[370,371] )[371,372] ;[372,373] }[374,375] function[376,384] name[385,393] ([393,394] name[394,395] ,[395,396] name[397,398] )[398,399] {[400,401] return[403,409] `[410,411] template[411,412] ${[412,414] name[414,415] }[415,416] template[416,417] `[417,418] +/-[419,420] ([421,422] string[422,427|423,426]="in " +/-[428,429] name[430,431] )[431,432] ;[432,433] }[434,435] function[436,444] name[445,450] ([450,451] name[451,452] ,[452,453] name[454,455] )[455,456] {[457,458] return[460,466] typeof[467,473] name[474,475] +/-[476,477] ([478,479] string[479,481|480,480]="" +/-[482,483] name[484,485] +/-[486,487] num[488,489] )[489,490] ;[490,491] }[492,493] function[494,502] name[503,517] ([517,518] name[518,519] ,[519,520] name[521,522] )[522,523] {[524,525] return[527,533] `[534,535] template[535,536] ${[536,538] name[538,539] }[539,540] template[540,540] `[540,541] +/-[542,543] string[544,547|545,546]=">" +/-[548,549] ([550,551] string[551,556|552,555]="in " +/-[557,558] name[559,560] )[560,561] ;[561,562] }[563,564] name[565,572] .[572,573] name[573,576] ([576,577] name[577,582] ([582,583] num[583,584] ,[584,585] num[586,587] )[587,588] ,[588,589] name[590,604] ([604,605] num[605,606] ,[606,607] num[608,609] )[609,610] )[610,611] ;[611,612] name[613,620] .[620,621] name[621,624] ([624,625] name[625,630] ([630,631] num[631,632] ,[632,633] num[634,635] )[635,636] ,[636,637] name[638,644] ([644,645] name[645,646] ,[646,647] name[648,649] )[649,650] ,[650,651] name[652,658] ([658,659] num[659,660] ,[660,661] num[662,663] )[663,664] ,[664,665] name[666,672] ([672,673] num[673,674] ,[674,675] num[676,677] )[677,678] )[678,679] ;[679,680] name[681,688] .[688,689] name[689,692] ([692,693] name[693,698] ([698,699] num[699,700] ,[700,701] num[702,703] ,[703,704] num[705,706] )[706,707] ,[707,708] name[709,715] ([715,716] num[716,717] ,[717,718] num[719,720] )[720,721] ,[721,722] name[723,731] ([731,732] num[732,733] ,[733,734] num[735,736] )[736,737] )[737,738] ;[738,739] function[740,748] name[749,750] ([750,751] )[751,752] {[753,754] }[754,755] end=756
```

## parses: tree

```
Program[0,756] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,14] name="typed"
    params[0]: Identifier[15,16] name="a"
    params[1]: Identifier[18,19] name="b"
    body: BlockStatement[21,56]
      body: ReturnStatement[24,54]
        argument: BinaryExpression[31,53] operator="+"
          left: UnaryExpression[31,39] prefix operator="typeof"
            argument: Identifier[38,39] name="a"
          right: BinaryExpression[43,52] operator="+"
            left: Literal[43,48] value="in " raw="\"in \""
            right: Identifier[51,52] name="b"
  body[1]: FunctionDeclaration[57,118]
    id: Identifier[66,72] name="called"
    params[0]: Identifier[73,74] name="a"
    params[1]: Identifier[76,77] name="b"
    body: BlockStatement[79,118]
      body: ReturnStatement[82,116]
        argument: BinaryExpression[89,115] operator="+"
          left: UnaryExpression[89,99] prefix operator="typeof"
            argument: CallExpression[96,99]
              callee: Identifier[96,97] name="a"
          right: BinaryExpression[103,114] operator="+"
            left: Literal[103,108] value="in " raw="\"in \""
            right: CallExpression[111,114]
              callee: Identifier[111,112] name="b"
  body[2]: FunctionDeclaration[119,178]
    id: Identifier[128,134] name="joined"
    params[0]: Identifier[135,136] name="a"
    params[1]: Identifier[138,139] name="b"
    body: BlockStatement[141,178]
      body: ReturnStatement[144,176]
        argument: BinaryExpression[151,175] operator="+"
          left: BinaryExpression[151,161] operator="+"
            left: Identifier[151,152] name="a"
            right: Literal[155,161] value=" is " raw="\" is \""
          right: BinaryExpression[165,174] operator="+"
            left: Literal[165,170] value="in " raw="\"in \""
            right: Identifier[173,174] name="b"
  body[3]: FunctionDeclaration[179,241]
    id: Identifier[188,194] name="quoted"
    params[0]: Identifier[195,196] name="a"
    params[1]: Identifier[198,199] name="b"
    body: BlockStatement[201,241]
      body: ReturnStatement[204,239]
        argument: BinaryExpression[211,238] operator="+"
          left: BinaryExpression[211,222] operator="+"
            left: Identifier[211,212] name="a"
            right: Literal[215,222] value="say \"" raw="'say \"'"
          right: BinaryExpression[226,237] operator="+"
            left: Literal[226,233] value="it's " raw="\"it's \""
            right: Identifier[236,237] name="b"
  body[4]: FunctionDeclaration[242,311]
    id: Identifier[251,256] name="spine"
    params[0]: Identifier[257,258] name="a"
    params[1]: Identifier[260,261] name="b"
    params[2]: Identifier[263,264] name="c"
    body: BlockStatement[266,311]
      body: ReturnStatement[269,309]
        argument: BinaryExpression[276,308] operator="+"
          left: UnaryExpression[276,284] prefix operator="typeof"
            argument: Identifier[283,284] name="a"
          right: BinaryExpression[288,307] operator="+"
            left: BinaryExpression[288,303] operator="+"
              left: BinaryExpression[288,297] operator="+"
                left: Literal[288,293] value="in " raw="\"in \""
                right: Identifier[296,297] name="b"
              right: Literal[300,303] value="!" raw="\"!\""
            right: Identifier[306,307] name="c"
  body[5]: FunctionDeclaration[312,375]
    id: Identifier[321,327] name="nested"
    params[0]: Identifier[328,329] name="a"
    params[1]: Identifier[331,332] name="b"
    body: BlockStatement[334,375]
      body: ReturnStatement[337,373]
        argument: BinaryExpression[344,372] operator="+"
          left: UnaryExpression[344,352] prefix operator="typeof"
            argument: Identifier[351,352] name="a"
          right: BinaryExpression[356,371] operator="+"
            left: Literal[356,361] value="in " raw="\"in \""
            right: BinaryExpression[365,370] operator="+"
              left: Identifier[365,366] name="b"
              right: Literal[369,370] value=1 raw="1"
  body[6]: FunctionDeclaration[376,435]
    id: Identifier[385,393] name="template"
    params[0]: Identifier[394,395] name="a"
    params[1]: Identifier[397,398] name="b"
    body: BlockStatement[400,435]
      body: ReturnStatement[403,433]
        argument: BinaryExpression[410,432] operator="+"
          left: TemplateLiteral[410,418]
            quasis[0]: TemplateElement[411,412] value={"raw":"<","cooked":"<"}
            quasis[1]: TemplateElement[416,417] value={"raw":">","cooked":">"} tail
            expressions: Identifier[414,415] name="a"
          right: BinaryExpression[422,431] operator="+"
            left: Literal[422,427] value="in " raw="\"in \""
            right: Identifier[430,431] name="b"
  body[7]: FunctionDeclaration[436,493]
    id: Identifier[445,450] name="empty"
    params[0]: Identifier[451,452] name="a"
    params[1]: Identifier[454,455] name="b"
    body: BlockStatement[457,493]
      body: ReturnStatement[460,491]
        argument: BinaryExpression[467,490] operator="+"
          left: UnaryExpression[467,475] prefix operator="typeof"
            argument: Identifier[474,475] name="a"
          right: BinaryExpression[479,489] operator="+"
            left: BinaryExpression[479,485] operator="+"
              left: Literal[479,481] raw="\"\""
              right: Identifier[484,485] name="b"
            right: Literal[488,489] value=1 raw="1"
  body[8]: FunctionDeclaration[494,564]
    id: Identifier[503,517] name="joinedTemplate"
    params[0]: Identifier[518,519] name="a"
    params[1]: Identifier[521,522] name="b"
    body: BlockStatement[524,564]
      body: ReturnStatement[527,562]
        argument: BinaryExpression[534,561] operator="+"
          left: BinaryExpression[534,547] operator="+"
            left: TemplateLiteral[534,541]
              quasis[0]: TemplateElement[535,536] value={"raw":"<","cooked":"<"}
              quasis[1]: TemplateElement[540,540] value={"raw":"","cooked":""} tail
              expressions: Identifier[538,539] name="a"
            right: Literal[544,547] value=">" raw="\">\""
          right: BinaryExpression[551,560] operator="+"
            left: Literal[551,556] value="in " raw="\"in \""
            right: Identifier[559,560] name="b"
  body[9]: ExpressionStatement[565,612]
    expression: CallExpression[565,611]
      callee: MemberExpression[565,576]
        object: Identifier[565,572] name="console"
        property: Identifier[573,576] name="log"
      arguments[0]: CallExpression[577,588]
        callee: Identifier[577,582] name="empty"
        arguments[0]: Literal[583,584] value=1 raw="1"
        arguments[1]: Literal[586,587] value=2 raw="2"
      arguments[1]: CallExpression[590,610]
        callee: Identifier[590,604] name="joinedTemplate"
        arguments[0]: Literal[605,606] value=1 raw="1"
        arguments[1]: Literal[608,609] value=2 raw="2"
  body[10]: ExpressionStatement[613,680]
    expression: CallExpression[613,679]
      callee: MemberExpression[613,624]
        object: Identifier[613,620] name="console"
        property: Identifier[621,624] name="log"
      arguments[0]: CallExpression[625,636]
        callee: Identifier[625,630] name="typed"
        arguments[0]: Literal[631,632] value=1 raw="1"
        arguments[1]: Literal[634,635] value=2 raw="2"
      arguments[1]: CallExpression[638,650]
        callee: Identifier[638,644] name="called"
        arguments[0]: Identifier[645,646] name="f"
        arguments[1]: Identifier[648,649] name="f"
      arguments[2]: CallExpression[652,664]
        callee: Identifier[652,658] name="joined"
        arguments[0]: Literal[659,660] value=1 raw="1"
        arguments[1]: Literal[662,663] value=2 raw="2"
      arguments[3]: CallExpression[666,678]
        callee: Identifier[666,672] name="quoted"
        arguments[0]: Literal[673,674] value=1 raw="1"
        arguments[1]: Literal[676,677] value=2 raw="2"
  body[11]: ExpressionStatement[681,739]
    expression: CallExpression[681,738]
      callee: MemberExpression[681,692]
        object: Identifier[681,688] name="console"
        property: Identifier[689,692] name="log"
      arguments[0]: CallExpression[693,707]
        callee: Identifier[693,698] name="spine"
        arguments[0]: Literal[699,700] value=1 raw="1"
        arguments[1]: Literal[702,703] value=2 raw="2"
        arguments[2]: Literal[705,706] value=3 raw="3"
      arguments[1]: CallExpression[709,721]
        callee: Identifier[709,715] name="nested"
        arguments[0]: Literal[716,717] value=1 raw="1"
        arguments[1]: Literal[719,720] value=2 raw="2"
      arguments[2]: CallExpression[723,737]
        callee: Identifier[723,731] name="template"
        arguments[0]: Literal[732,733] value=1 raw="1"
        arguments[1]: Literal[735,736] value=2 raw="2"
  body[12]: FunctionDeclaration[740,755]
    id: Identifier[749,750] name="f"
    body: BlockStatement[753,755]
```

## prints {"mode":"beautify"}: code

```
function typed(a, b) {
  return typeof a + ("in " + b);
}
function called(a, b) {
  return typeof a() + ("in " + b());
}
function joined(a, b) {
  return a + " is " + ("in " + b);
}
function quoted(a, b) {
  return a + 'say "' + ("it's " + b);
}
function spine(a, b, c) {
  return typeof a + ("in " + b + "!" + c);
}
function nested(a, b) {
  return typeof a + ("in " + (b + 1));
}
function template(a, b) {
  return `<${a}>` + ("in " + b);
}
function empty(a, b) {
  return typeof a + ("" + b + 1);
}
function joinedTemplate(a, b) {
  return `<${a}` + ">" + ("in " + b);
}
console.log(empty(1, 2), joinedTemplate(1, 2));
console.log(typed(1, 2), called(f, f), joined(1, 2), quoted(1, 2));
console.log(spine(1, 2, 3), nested(1, 2), template(1, 2));
function f() {}
```

## prints {"mode":"minify"}: code

```
function typed(a,b){return typeof a+("in "+b)}function called(a,b){return typeof a()+("in "+b())}function joined(a,b){return a+" is "+("in "+b)}function quoted(a,b){return a+'say "'+("it's "+b)}function spine(a,b,c){return typeof a+("in "+b+"!"+c)}function nested(a,b){return typeof a+("in "+(b+1))}function template(a,b){return`<${a}>`+("in "+b)}function empty(a,b){return typeof a+(""+b+1)}function joinedTemplate(a,b){return`<${a}`+">"+("in "+b)}console.log(empty(1,2),joinedTemplate(1,2));console.log(typed(1,2),called(f,f),joined(1,2),quoted(1,2));console.log(spine(1,2,3),nested(1,2),template(1,2));function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function typed(a,b){return typeof a+"in "+b}function called(a,b){return typeof a()+"in "+b()}function joined(a,b){return a+" is in "+b}function quoted(a,b){return a+"say \"it's "+b}function spine(a,b,c){return typeof a+"in "+b+"!"+c}function nested(a,b){return typeof a+"in "+(b+1)}function template(a,b){return`<${a}>`+"in "+b}function empty(a,b){return typeof a+b+1}function joinedTemplate(a,b){return`<${a}>`+"in "+b}console.log(empty(1,2),joinedTemplate(1,2)),console.log(typed(1,2),called(f,f),joined(1,2),quoted(1,2)),console.log(spine(1,2,3),nested(1,2),template(1,2));function f(){}
```

## prints {"mode":"copy"}: code

```
function typed(a, b) {
	return typeof a + ("in " + b);
}
function called(a, b) {
	return typeof a() + ("in " + b());
}
function joined(a, b) {
	return a + " is " + ("in " + b);
}
function quoted(a, b) {
	return a + 'say "' + ("it's " + b);
}
function spine(a, b, c) {
	return typeof a + ("in " + b + "!" + c);
}
function nested(a, b) {
	return typeof a + ("in " + (b + 1));
}
function template(a, b) {
	return `<${a}>` + ("in " + b);
}
function empty(a, b) {
	return typeof a + ("" + b + 1);
}
function joinedTemplate(a, b) {
	return `<${a}` + ">" + ("in " + b);
}
console.log(empty(1, 2), joinedTemplate(1, 2));
console.log(typed(1, 2), called(f, f), joined(1, 2), quoted(1, 2));
console.log(spine(1, 2, 3), nested(1, 2), template(1, 2));
function f() {}

```
