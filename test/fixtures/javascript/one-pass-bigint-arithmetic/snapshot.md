## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10]=2n ;[10,11] name[12,19] .[19,20] name[20,23] ([23,24] {[24,25] name[26,29] :[29,30] num[31,34]=10n +/-[35,36] num[37,40]=15n ,[40,41] name[42,45] :[45,46] num[47,49]=1n +/-[50,51] num[52,54]=3n ,[54,55] name[56,59] :[59,60] num[61,63]=5n *[64,65] num[66,68]=5n ,[68,69] name[70,73] :[73,74] num[75,78]=15n /[79,80] num[81,83]=5n }[84,85] )[85,86] ;[86,87] name[88,95] .[95,96] name[96,99] ([99,100] ([100,101] num[101,103]=1n +/-[104,105] num[106,108]=2n )[108,109] *[110,111] name[112,113] ,[113,114] ([115,116] num[116,118]=1n +/-[119,120] num[121,123]=3n )[123,124] *[125,126] name[127,128] ,[128,129] ([130,131] num[131,133]=1n +/-[134,135] num[136,138]=3n )[138,139] .[139,140] name[140,148] ([148,149] )[149,150] ,[150,151] ([152,153] num[153,155]=1n +/-[156,157] num[158,160]=2n )[160,161] .[161,162] name[162,170] ([170,171] )[171,172] )[172,173] ;[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,188] +/-[189,190] ([191,192] num[192,194]=1n +/-[195,196] num[197,199]=3n )[199,200] ,[200,201] +/-[202,203] ([203,204] num[204,206]=1n +/-[207,208] num[209,211]=3n )[211,212] ,[212,213] num[214,216]=2n **[217,219] num[220,223]=64n ,[223,224] num[225,227]=2n **[228,230] num[231,233]=3n ,[233,234] num[235,237]=7n %[238,239] num[240,242]=4n ,[242,243] !/~[244,245] num[245,247]=5n +/-[248,249] num[250,252]=1n )[252,253] ;[253,254] name[255,262] .[262,263] name[263,266] ([266,267] num[267,269]=1n <</>>/>>>[270,272] num[273,275]=3n ,[275,276] +/-[277,278] num[278,280]=9n <</>>/>>>[281,283] num[284,286]=1n ,[286,287] num[288,290]=6n &[291,292] num[293,295]=3n ,[295,296] num[297,299]=6n |[300,301] num[302,304]=3n ,[304,305] num[306,308]=6n ^[309,310] num[311,313]=3n ,[313,314] typeof[315,321] ([322,323] num[323,325]=1n +/-[326,327] num[328,330]=2n )[330,331] )[331,332] ;[332,333] var[334,337] name[338,339] =[340,341] num[342,344]=1n +/-[345,346] num[347,349]=3n ;[349,350] name[351,352] _=[353,355] num[356,358]=1n +/-[359,360] num[361,363]=3n ;[363,364] name[365,372] .[372,373] name[373,376] ([376,377] name[377,378] ,[378,379] name[380,381] ?[382,383] num[384,386]=1n +/-[387,388] num[389,391]=4n :[392,393] num[394,396]=2n +/-[397,398] num[399,401]=1n ,[401,402] [[403,404] num[404,406]=1n +/-[407,408] num[409,411]=9n ][411,412] )[412,413] ;[413,414] try[415,418] {[419,420] name[422,429] .[429,430] name[430,433] ([433,434] num[434,436]=1n /[437,438] num[439,441]=0n )[441,442] ;[442,443] }[444,445] catch[446,451] ([452,453] name[453,454] )[454,455] {[456,457] name[459,466] .[466,467] name[467,470] ([470,471] name[471,472] .[472,473] name[473,477] )[477,478] ;[478,479] }[480,481] try[482,485] {[486,487] name[489,496] .[496,497] name[497,500] ([500,501] num[501,503]=5n %[504,505] num[506,508]=0n )[508,509] ;[509,510] }[511,512] catch[513,518] ([519,520] name[520,521] )[521,522] {[523,524] name[526,533] .[533,534] name[534,537] ([537,538] name[538,539] .[539,540] name[540,544] )[544,545] ;[545,546] }[547,548] try[549,552] {[553,554] name[556,563] .[563,564] name[564,567] ([567,568] num[568,570]=2n **[571,573] +/-[574,575] num[575,577]=1n )[577,578] ;[578,579] }[580,581] catch[582,587] ([588,589] name[589,590] )[590,591] {[592,593] name[595,602] .[602,603] name[603,606] ([606,607] name[607,608] .[608,609] name[609,613] )[613,614] ;[614,615] }[616,617] try[618,621] {[622,623] name[625,632] .[632,633] name[633,636] ([636,637] num[637,639]=1n <</>>/>>>[640,643] num[644,646]=0n )[646,647] ;[647,648] }[649,650] catch[651,656] ([657,658] name[658,659] )[659,660] {[661,662] name[664,671] .[671,672] name[672,675] ([675,676] name[676,677] .[677,678] name[678,682] )[682,683] ;[683,684] }[685,686] end=687
```

## parses: tree

```
Program[0,687] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] value=2n raw="2n"
  body[1]: ExpressionStatement[12,87]
    expression: CallExpression[12,86]
      callee: MemberExpression[12,23]
        object: Identifier[12,19] name="console"
        property: Identifier[20,23] name="log"
      arguments: ObjectExpression[24,85]
        properties[0]: Property[26,40] kind="init"
          key: Identifier[26,29] name="sum"
          value: BinaryExpression[31,40] operator="+"
            left: Literal[31,34] value=10n raw="10n"
            right: Literal[37,40] value=15n raw="15n"
        properties[1]: Property[42,54] kind="init"
          key: Identifier[42,45] name="sub"
          value: BinaryExpression[47,54] operator="-"
            left: Literal[47,49] value=1n raw="1n"
            right: Literal[52,54] value=3n raw="3n"
        properties[2]: Property[56,68] kind="init"
          key: Identifier[56,59] name="mul"
          value: BinaryExpression[61,68] operator="*"
            left: Literal[61,63] value=5n raw="5n"
            right: Literal[66,68] value=5n raw="5n"
        properties[3]: Property[70,83] kind="init"
          key: Identifier[70,73] name="div"
          value: BinaryExpression[75,83] operator="/"
            left: Literal[75,78] value=15n raw="15n"
            right: Literal[81,83] value=5n raw="5n"
  body[2]: ExpressionStatement[88,174]
    expression: CallExpression[88,173]
      callee: MemberExpression[88,99]
        object: Identifier[88,95] name="console"
        property: Identifier[96,99] name="log"
      arguments[0]: BinaryExpression[100,113] operator="*"
        left: BinaryExpression[101,108] operator="+"
          left: Literal[101,103] value=1n raw="1n"
          right: Literal[106,108] value=2n raw="2n"
        right: Identifier[112,113] name="x"
      arguments[1]: BinaryExpression[115,128] operator="*"
        left: BinaryExpression[116,123] operator="-"
          left: Literal[116,118] value=1n raw="1n"
          right: Literal[121,123] value=3n raw="3n"
        right: Identifier[127,128] name="x"
      arguments[2]: CallExpression[130,150]
        callee: MemberExpression[130,148]
          object: BinaryExpression[131,138] operator="-"
            left: Literal[131,133] value=1n raw="1n"
            right: Literal[136,138] value=3n raw="3n"
          property: Identifier[140,148] name="toString"
      arguments[3]: CallExpression[152,172]
        callee: MemberExpression[152,170]
          object: BinaryExpression[153,160] operator="+"
            left: Literal[153,155] value=1n raw="1n"
            right: Literal[158,160] value=2n raw="2n"
          property: Identifier[162,170] name="toString"
  body[3]: ExpressionStatement[175,254]
    expression: CallExpression[175,253]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: BinaryExpression[187,200] operator="-"
        left: Identifier[187,188] name="x"
        right: BinaryExpression[192,199] operator="-"
          left: Literal[192,194] value=1n raw="1n"
          right: Literal[197,199] value=3n raw="3n"
      arguments[1]: UnaryExpression[202,212] prefix operator="-"
        argument: BinaryExpression[204,211] operator="-"
          left: Literal[204,206] value=1n raw="1n"
          right: Literal[209,211] value=3n raw="3n"
      arguments[2]: BinaryExpression[214,223] operator="**"
        left: Literal[214,216] value=2n raw="2n"
        right: Literal[220,223] value=64n raw="64n"
      arguments[3]: BinaryExpression[225,233] operator="**"
        left: Literal[225,227] value=2n raw="2n"
        right: Literal[231,233] value=3n raw="3n"
      arguments[4]: BinaryExpression[235,242] operator="%"
        left: Literal[235,237] value=7n raw="7n"
        right: Literal[240,242] value=4n raw="4n"
      arguments[5]: BinaryExpression[244,252] operator="+"
        left: UnaryExpression[244,247] prefix operator="~"
          argument: Literal[245,247] value=5n raw="5n"
        right: Literal[250,252] value=1n raw="1n"
  body[4]: ExpressionStatement[255,333]
    expression: CallExpression[255,332]
      callee: MemberExpression[255,266]
        object: Identifier[255,262] name="console"
        property: Identifier[263,266] name="log"
      arguments[0]: BinaryExpression[267,275] operator="<<"
        left: Literal[267,269] value=1n raw="1n"
        right: Literal[273,275] value=3n raw="3n"
      arguments[1]: BinaryExpression[277,286] operator=">>"
        left: UnaryExpression[277,280] prefix operator="-"
          argument: Literal[278,280] value=9n raw="9n"
        right: Literal[284,286] value=1n raw="1n"
      arguments[2]: BinaryExpression[288,295] operator="&"
        left: Literal[288,290] value=6n raw="6n"
        right: Literal[293,295] value=3n raw="3n"
      arguments[3]: BinaryExpression[297,304] operator="|"
        left: Literal[297,299] value=6n raw="6n"
        right: Literal[302,304] value=3n raw="3n"
      arguments[4]: BinaryExpression[306,313] operator="^"
        left: Literal[306,308] value=6n raw="6n"
        right: Literal[311,313] value=3n raw="3n"
      arguments[5]: UnaryExpression[315,331] prefix operator="typeof"
        argument: BinaryExpression[323,330] operator="+"
          left: Literal[323,325] value=1n raw="1n"
          right: Literal[328,330] value=2n raw="2n"
  body[5]: VariableDeclaration[334,350] kind="var"
    declarations: VariableDeclarator[338,349]
      id: Identifier[338,339] name="y"
      init: BinaryExpression[342,349] operator="-"
        left: Literal[342,344] value=1n raw="1n"
        right: Literal[347,349] value=3n raw="3n"
  body[6]: ExpressionStatement[351,364]
    expression: AssignmentExpression[351,363] operator="-="
      left: Identifier[351,352] name="y"
      right: BinaryExpression[356,363] operator="-"
        left: Literal[356,358] value=1n raw="1n"
        right: Literal[361,363] value=3n raw="3n"
  body[7]: ExpressionStatement[365,414]
    expression: CallExpression[365,413]
      callee: MemberExpression[365,376]
        object: Identifier[365,372] name="console"
        property: Identifier[373,376] name="log"
      arguments[0]: Identifier[377,378] name="y"
      arguments[1]: ConditionalExpression[380,401]
        test: Identifier[380,381] name="x"
        consequent: BinaryExpression[384,391] operator="-"
          left: Literal[384,386] value=1n raw="1n"
          right: Literal[389,391] value=4n raw="4n"
        alternate: BinaryExpression[394,401] operator="-"
          left: Literal[394,396] value=2n raw="2n"
          right: Literal[399,401] value=1n raw="1n"
      arguments[2]: ArrayExpression[403,412]
        elements: BinaryExpression[404,411] operator="-"
          left: Literal[404,406] value=1n raw="1n"
          right: Literal[409,411] value=9n raw="9n"
  body[8]: TryStatement[415,481]
    block: BlockStatement[419,445]
      body: ExpressionStatement[422,443]
        expression: CallExpression[422,442]
          callee: MemberExpression[422,433]
            object: Identifier[422,429] name="console"
            property: Identifier[430,433] name="log"
          arguments: BinaryExpression[434,441] operator="/"
            left: Literal[434,436] value=1n raw="1n"
            right: Literal[439,441] value=0n raw="0n"
    handler: CatchClause[446,481]
      param: Identifier[453,454] name="e"
      body: BlockStatement[456,481]
        body: ExpressionStatement[459,479]
          expression: CallExpression[459,478]
            callee: MemberExpression[459,470]
              object: Identifier[459,466] name="console"
              property: Identifier[467,470] name="log"
            arguments: MemberExpression[471,477]
              object: Identifier[471,472] name="e"
              property: Identifier[473,477] name="name"
  body[9]: TryStatement[482,548]
    block: BlockStatement[486,512]
      body: ExpressionStatement[489,510]
        expression: CallExpression[489,509]
          callee: MemberExpression[489,500]
            object: Identifier[489,496] name="console"
            property: Identifier[497,500] name="log"
          arguments: BinaryExpression[501,508] operator="%"
            left: Literal[501,503] value=5n raw="5n"
            right: Literal[506,508] value=0n raw="0n"
    handler: CatchClause[513,548]
      param: Identifier[520,521] name="e"
      body: BlockStatement[523,548]
        body: ExpressionStatement[526,546]
          expression: CallExpression[526,545]
            callee: MemberExpression[526,537]
              object: Identifier[526,533] name="console"
              property: Identifier[534,537] name="log"
            arguments: MemberExpression[538,544]
              object: Identifier[538,539] name="e"
              property: Identifier[540,544] name="name"
  body[10]: TryStatement[549,617]
    block: BlockStatement[553,581]
      body: ExpressionStatement[556,579]
        expression: CallExpression[556,578]
          callee: MemberExpression[556,567]
            object: Identifier[556,563] name="console"
            property: Identifier[564,567] name="log"
          arguments: BinaryExpression[568,577] operator="**"
            left: Literal[568,570] value=2n raw="2n"
            right: UnaryExpression[574,577] prefix operator="-"
              argument: Literal[575,577] value=1n raw="1n"
    handler: CatchClause[582,617]
      param: Identifier[589,590] name="e"
      body: BlockStatement[592,617]
        body: ExpressionStatement[595,615]
          expression: CallExpression[595,614]
            callee: MemberExpression[595,606]
              object: Identifier[595,602] name="console"
              property: Identifier[603,606] name="log"
            arguments: MemberExpression[607,613]
              object: Identifier[607,608] name="e"
              property: Identifier[609,613] name="name"
  body[11]: TryStatement[618,686]
    block: BlockStatement[622,650]
      body: ExpressionStatement[625,648]
        expression: CallExpression[625,647]
          callee: MemberExpression[625,636]
            object: Identifier[625,632] name="console"
            property: Identifier[633,636] name="log"
          arguments: BinaryExpression[637,646] operator=">>>"
            left: Literal[637,639] value=1n raw="1n"
            right: Literal[644,646] value=0n raw="0n"
    handler: CatchClause[651,686]
      param: Identifier[658,659] name="e"
      body: BlockStatement[661,686]
        body: ExpressionStatement[664,684]
          expression: CallExpression[664,683]
            callee: MemberExpression[664,675]
              object: Identifier[664,671] name="console"
              property: Identifier[672,675] name="log"
            arguments: MemberExpression[676,682]
              object: Identifier[676,677] name="e"
              property: Identifier[678,682] name="name"
```

## prints {"mode":"beautify"}: code

```
var x = 2n;
console.log({ sum: 10n + 15n, sub: 1n - 3n, mul: 5n * 5n, div: 15n / 5n });
console.log(
  (1n + 2n) * x,
  (1n - 3n) * x,
  (1n - 3n).toString(),
  (1n + 2n).toString()
);
console.log(x - (1n - 3n), -(1n - 3n), 2n ** 64n, 2n ** 3n, 7n % 4n, ~5n + 1n);
console.log(1n << 3n, -9n >> 1n, 6n & 3n, 6n | 3n, 6n ^ 3n, typeof (1n + 2n));
var y = 1n - 3n;
y -= 1n - 3n;
console.log(y, x ? 1n - 4n : 2n - 1n, [1n - 9n]);
try {
  console.log(1n / 0n);
} catch (e) {
  console.log(e.name);
}
try {
  console.log(5n % 0n);
} catch (e) {
  console.log(e.name);
}
try {
  console.log(2n ** -1n);
} catch (e) {
  console.log(e.name);
}
try {
  console.log(1n >>> 0n);
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
var x=2n;console.log({sum:10n+15n,sub:1n-3n,mul:5n*5n,div:15n/5n});console.log((1n+2n)*x,(1n-3n)*x,(1n-3n).toString(),(1n+2n).toString());console.log(x-(1n-3n),-(1n-3n),2n**64n,2n**3n,7n%4n,~5n+1n);console.log(1n<<3n,-9n>>1n,6n&3n,6n|3n,6n^3n,typeof(1n+2n));var y=1n-3n;y-=1n-3n;console.log(y,x?1n-4n:2n-1n,[1n-9n]);try{console.log(1n/0n)}catch(e){console.log(e.name)}try{console.log(5n%0n)}catch(e){console.log(e.name)}try{console.log(2n**-1n)}catch(e){console.log(e.name)}try{console.log(1n>>>0n)}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var x=2n;console.log({sum:25n,sub:-2n,mul:25n,div:3n}),console.log(3n*x,(1n-3n)*x,(1n-3n).toString(),(1n+2n).toString()),console.log(x-(1n-3n),-(1n-3n),2n**64n,8n,3n,-5n),console.log(8n,-5n,2n,7n,5n,typeof 3n);var y=-2n;y-=-2n,console.log(y,x?1n-4n:1n,[-8n]);try{console.log(1n/0n)}catch(e){console.log(e.name)}try{console.log(5n%0n)}catch(e){console.log(e.name)}try{console.log(2n**-1n)}catch(e){console.log(e.name)}try{console.log(1n>>>0n)}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=2n;console.log({sum:25n,sub:-2n,mul:25n,div:3n}),console.log(3n*x,(1n-3n)*x,(1n-3n).toString(),(1n+2n).toString()),console.log(x-(1n-3n),-(1n-3n),2n**64n,8n,3n,-5n),console.log(8n,-5n,2n,7n,5n,typeof 3n);var y=-2n;y-=-2n,console.log(y,x?1n-4n:1n,[-8n]);try{console.log(1n/0n)}catch(e){console.log(e.name)}try{console.log(5n%0n)}catch(e){console.log(e.name)}try{console.log(2n**-1n)}catch(e){console.log(e.name)}try{console.log(1n>>>0n)}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
var x = 2n;
console.log({ sum: 10n + 15n, sub: 1n - 3n, mul: 5n * 5n, div: 15n / 5n });
console.log((1n + 2n) * x, (1n - 3n) * x, (1n - 3n).toString(), (1n + 2n).toString());
console.log(x - (1n - 3n), -(1n - 3n), 2n ** 64n, 2n ** 3n, 7n % 4n, ~5n + 1n);
console.log(1n << 3n, -9n >> 1n, 6n & 3n, 6n | 3n, 6n ^ 3n, typeof (1n + 2n));
var y = 1n - 3n;
y -= 1n - 3n;
console.log(y, x ? 1n - 4n : 2n - 1n, [1n - 9n]);
try {
	console.log(1n / 0n);
} catch (e) {
	console.log(e.name);
}
try {
	console.log(5n % 0n);
} catch (e) {
	console.log(e.name);
}
try {
	console.log(2n ** -1n);
} catch (e) {
	console.log(e.name);
}
try {
	console.log(1n >>> 0n);
} catch (e) {
	console.log(e.name);
}

```
