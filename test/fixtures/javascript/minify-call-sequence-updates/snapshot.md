## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] string[10,16|11,15]="flag" ;[16,17] var[18,21] name[22,25] =[26,27] {[28,29] name[30,34] :[34,35] num[36,37] }[38,39] ;[39,40] name[42,45] [[45,46] string[46,52|47,51]="flag" ][52,53] ++/--[53,55] ;[55,56] name[57,64] .[64,65] name[65,68] ([68,69] name[69,72] [[72,73] name[73,76] ][76,77] )[77,78] ;[78,79] ([80,81] name[81,84] [[84,85] string[85,91|86,90]="flag" ][91,92] )[92,93] ++/--[93,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] name[109,112] [[112,113] name[113,116] ][116,117] )[117,118] ;[118,119] name[120,127] .[127,128] name[128,131] ([131,132] ++/--[132,134] name[134,137] [[137,138] string[138,144|139,143]="flag" ][144,145] )[145,146] ;[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,163] [[163,164] string[164,170|165,169]="flag" ][170,171] ++/--[171,173] )[173,174] ;[174,175] name[176,183] .[183,184] name[184,187] ([187,188] ++/--[188,190] name[190,193] [[193,194] string[194,200|195,199]="flag" ][200,201] )[201,202] ;[202,203] name[205,208] .[208,209] name[209,213] ++/--[213,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,232] [[232,233] name[233,236] ][236,237] )[237,238] ;[238,239] function[241,249] name[250,261] ([261,262] name[262,265] )[265,266] {[267,268] name[273,276] [[276,277] string[277,283|278,282]="flag" ][283,284] ++/--[284,286] ;[286,287] name[292,295] .[295,296] name[296,300] ++/--[300,302] ;[302,303] return[308,314] name[315,318] [[318,319] string[319,325|320,324]="flag" ][325,326] ;[326,327] }[328,329] name[331,338] .[338,339] name[339,342] ([342,343] name[343,354] ([354,355] {[355,356] name[357,361] :[361,362] num[363,364] }[365,366] )[366,367] )[367,368] ;[368,369] name[370,377] .[377,378] name[378,381] ([381,382] name[382,385] [[385,386] string[386,392|387,391]="flag" ][392,393] )[393,394] ;[394,395] name[397,400] [[400,401] name[401,404] ][404,405] ++/--[405,407] ;[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[421,424] [[424,425] name[425,428] ][428,429] )[429,430] ;[430,431] this[433,437] .[437,438] name[438,442] =[443,444] num[445,446] ;[446,447] this[448,452] [[452,453] name[453,456] ][456,457] ++/--[457,459] ;[459,460] name[461,468] .[468,469] name[469,472] ([472,473] this[473,477] .[477,478] name[478,482] )[482,483] ;[483,484] function[486,494] name[495,504] ([504,505] )[505,506] {[507,508] return[513,519] name[520,523] ;[523,524] }[525,526] name[528,537] ([537,538] )[538,539] [[539,540] name[540,543] ][543,544] ++/--[544,546] ;[546,547] name[548,555] .[555,556] name[556,559] ([559,560] name[560,563] [[563,564] name[564,567] ][567,568] )[568,569] ;[569,570] ([572,573] name[573,582] ?.[582,584] ([584,585] )[585,586] )[586,587] [[587,588] name[588,591] ][591,592] ++/--[592,594] ;[594,595] name[596,603] .[603,604] name[604,607] ([607,608] name[608,611] [[611,612] name[612,615] ][615,616] )[616,617] ;[617,618] ([620,621] {[621,622] name[623,627] :[627,628] num[629,630] }[631,632] )[632,633] [[633,634] name[634,637] ][637,638] ++/--[638,640] ;[640,641] var[643,646] name[647,653] =[654,655] {[656,657] name[658,662] :[662,663] {[664,665] name[666,671] :[671,672] num[673,674] }[675,676] }[677,678] ;[678,679] name[680,686] [[686,687] name[687,690] ][690,691] .[691,692] name[692,697] ++/--[697,699] ;[699,700] name[701,708] .[708,709] name[709,712] ([712,713] name[713,719] .[719,720] name[720,724] .[724,725] name[725,730] )[730,731] ;[731,732] end=733
```

## parses: tree

```
Program[0,733] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,7] name="key"
      init: Literal[10,16] value="flag" raw="\"flag\""
  body[1]: VariableDeclaration[18,40] kind="var"
    declarations: VariableDeclarator[22,39]
      id: Identifier[22,25] name="obj"
      init: ObjectExpression[28,39]
        properties: Property[30,37] kind="init"
          key: Identifier[30,34] name="flag"
          value: Literal[36,37] value=1 raw="1"
  body[2]: ExpressionStatement[42,56]
    expression: UpdateExpression[42,55] operator="++"
      argument: MemberExpression[42,53] computed
        object: Identifier[42,45] name="obj"
        property: Literal[46,52] value="flag" raw="\"flag\""
  body[3]: ExpressionStatement[57,79]
    expression: CallExpression[57,78]
      callee: MemberExpression[57,68]
        object: Identifier[57,64] name="console"
        property: Identifier[65,68] name="log"
      arguments: MemberExpression[69,77] computed
        object: Identifier[69,72] name="obj"
        property: Identifier[73,76] name="key"
  body[4]: ExpressionStatement[80,96]
    expression: UpdateExpression[80,95] operator="++"
      argument: MemberExpression[81,92] computed
        object: Identifier[81,84] name="obj"
        property: Literal[85,91] value="flag" raw="\"flag\""
  body[5]: ExpressionStatement[97,119]
    expression: CallExpression[97,118]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: MemberExpression[109,117] computed
        object: Identifier[109,112] name="obj"
        property: Identifier[113,116] name="key"
  body[6]: ExpressionStatement[120,147]
    expression: CallExpression[120,146]
      callee: MemberExpression[120,131]
        object: Identifier[120,127] name="console"
        property: Identifier[128,131] name="log"
      arguments: UpdateExpression[132,145] prefix operator="++"
        argument: MemberExpression[134,145] computed
          object: Identifier[134,137] name="obj"
          property: Literal[138,144] value="flag" raw="\"flag\""
  body[7]: ExpressionStatement[148,175]
    expression: CallExpression[148,174]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments: UpdateExpression[160,173] operator="--"
        argument: MemberExpression[160,171] computed
          object: Identifier[160,163] name="obj"
          property: Literal[164,170] value="flag" raw="\"flag\""
  body[8]: ExpressionStatement[176,203]
    expression: CallExpression[176,202]
      callee: MemberExpression[176,187]
        object: Identifier[176,183] name="console"
        property: Identifier[184,187] name="log"
      arguments: UpdateExpression[188,201] prefix operator="--"
        argument: MemberExpression[190,201] computed
          object: Identifier[190,193] name="obj"
          property: Literal[194,200] value="flag" raw="\"flag\""
  body[9]: ExpressionStatement[205,216]
    expression: UpdateExpression[205,215] operator="++"
      argument: MemberExpression[205,213]
        object: Identifier[205,208] name="obj"
        property: Identifier[209,213] name="flag"
  body[10]: ExpressionStatement[217,239]
    expression: CallExpression[217,238]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: MemberExpression[229,237] computed
        object: Identifier[229,232] name="obj"
        property: Identifier[233,236] name="key"
  body[11]: FunctionDeclaration[241,329]
    id: Identifier[250,261] name="updateLocal"
    params: Identifier[262,265] name="obj"
    body: BlockStatement[267,329]
      body[0]: ExpressionStatement[273,287]
        expression: UpdateExpression[273,286] operator="++"
          argument: MemberExpression[273,284] computed
            object: Identifier[273,276] name="obj"
            property: Literal[277,283] value="flag" raw="\"flag\""
      body[1]: ExpressionStatement[292,303]
        expression: UpdateExpression[292,302] operator="--"
          argument: MemberExpression[292,300]
            object: Identifier[292,295] name="obj"
            property: Identifier[296,300] name="flag"
      body[2]: ReturnStatement[308,327]
        argument: MemberExpression[315,326] computed
          object: Identifier[315,318] name="obj"
          property: Literal[319,325] value="flag" raw="\"flag\""
  body[12]: ExpressionStatement[331,369]
    expression: CallExpression[331,368]
      callee: MemberExpression[331,342]
        object: Identifier[331,338] name="console"
        property: Identifier[339,342] name="log"
      arguments: CallExpression[343,367]
        callee: Identifier[343,354] name="updateLocal"
        arguments: ObjectExpression[355,366]
          properties: Property[357,364] kind="init"
            key: Identifier[357,361] name="flag"
            value: Literal[363,364] value=1 raw="1"
  body[13]: ExpressionStatement[370,395]
    expression: CallExpression[370,394]
      callee: MemberExpression[370,381]
        object: Identifier[370,377] name="console"
        property: Identifier[378,381] name="log"
      arguments: MemberExpression[382,393] computed
        object: Identifier[382,385] name="obj"
        property: Literal[386,392] value="flag" raw="\"flag\""
  body[14]: ExpressionStatement[397,408]
    expression: UpdateExpression[397,407] operator="++"
      argument: MemberExpression[397,405] computed
        object: Identifier[397,400] name="obj"
        property: Identifier[401,404] name="KEY"
  body[15]: ExpressionStatement[409,431]
    expression: CallExpression[409,430]
      callee: MemberExpression[409,420]
        object: Identifier[409,416] name="console"
        property: Identifier[417,420] name="log"
      arguments: MemberExpression[421,429] computed
        object: Identifier[421,424] name="obj"
        property: Identifier[425,428] name="key"
  body[16]: ExpressionStatement[433,447]
    expression: AssignmentExpression[433,446] operator="="
      left: MemberExpression[433,442]
        object: ThisExpression[433,437]
        property: Identifier[438,442] name="flag"
      right: Literal[445,446] value=1 raw="1"
  body[17]: ExpressionStatement[448,460]
    expression: UpdateExpression[448,459] operator="++"
      argument: MemberExpression[448,457] computed
        object: ThisExpression[448,452]
        property: Identifier[453,456] name="KEY"
  body[18]: ExpressionStatement[461,484]
    expression: CallExpression[461,483]
      callee: MemberExpression[461,472]
        object: Identifier[461,468] name="console"
        property: Identifier[469,472] name="log"
      arguments: MemberExpression[473,482]
        object: ThisExpression[473,477]
        property: Identifier[478,482] name="flag"
  body[19]: FunctionDeclaration[486,526]
    id: Identifier[495,504] name="getObject"
    body: BlockStatement[507,526]
      body: ReturnStatement[513,524]
        argument: Identifier[520,523] name="obj"
  body[20]: ExpressionStatement[528,547]
    expression: UpdateExpression[528,546] operator="++"
      argument: MemberExpression[528,544] computed
        object: CallExpression[528,539]
          callee: Identifier[528,537] name="getObject"
        property: Identifier[540,543] name="KEY"
  body[21]: ExpressionStatement[548,570]
    expression: CallExpression[548,569]
      callee: MemberExpression[548,559]
        object: Identifier[548,555] name="console"
        property: Identifier[556,559] name="log"
      arguments: MemberExpression[560,568] computed
        object: Identifier[560,563] name="obj"
        property: Identifier[564,567] name="key"
  body[22]: ExpressionStatement[572,595]
    expression: UpdateExpression[572,594] operator="++"
      argument: MemberExpression[572,592] computed
        object: ChainExpression[573,586]
          expression: CallExpression[573,586] optional
            callee: Identifier[573,582] name="getObject"
        property: Identifier[588,591] name="KEY"
  body[23]: ExpressionStatement[596,618]
    expression: CallExpression[596,617]
      callee: MemberExpression[596,607]
        object: Identifier[596,603] name="console"
        property: Identifier[604,607] name="log"
      arguments: MemberExpression[608,616] computed
        object: Identifier[608,611] name="obj"
        property: Identifier[612,615] name="key"
  body[24]: ExpressionStatement[620,641]
    expression: UpdateExpression[620,640] operator="++"
      argument: MemberExpression[620,638] computed
        object: ObjectExpression[621,632]
          properties: Property[623,630] kind="init"
            key: Identifier[623,627] name="flag"
            value: Literal[629,630] value=1 raw="1"
        property: Identifier[634,637] name="KEY"
  body[25]: VariableDeclaration[643,679] kind="var"
    declarations: VariableDeclarator[647,678]
      id: Identifier[647,653] name="nested"
      init: ObjectExpression[656,678]
        properties: Property[658,676] kind="init"
          key: Identifier[658,662] name="flag"
          value: ObjectExpression[664,676]
            properties: Property[666,674] kind="init"
              key: Identifier[666,671] name="value"
              value: Literal[673,674] value=1 raw="1"
  body[26]: ExpressionStatement[680,700]
    expression: UpdateExpression[680,699] operator="++"
      argument: MemberExpression[680,697]
        object: MemberExpression[680,691] computed
          object: Identifier[680,686] name="nested"
          property: Identifier[687,690] name="KEY"
        property: Identifier[692,697] name="value"
  body[27]: ExpressionStatement[701,732]
    expression: CallExpression[701,731]
      callee: MemberExpression[701,712]
        object: Identifier[701,708] name="console"
        property: Identifier[709,712] name="log"
      arguments: MemberExpression[713,730]
        object: MemberExpression[713,724]
          object: Identifier[713,719] name="nested"
          property: Identifier[720,724] name="flag"
        property: Identifier[725,730] name="value"
```

## prints {"mode":"beautify"}: code

```
var key = "flag";
var obj = { flag: 1 };

obj["flag"]++;
console.log(obj[key]);
obj["flag"]++;
console.log(obj[key]);
console.log(++obj["flag"]);
console.log(obj["flag"]--);
console.log(--obj["flag"]);

obj.flag++;
console.log(obj[key]);

function updateLocal(obj) {
  obj["flag"]++;
  obj.flag--;
  return obj["flag"];
}

console.log(updateLocal({ flag: 1 }));
console.log(obj["flag"]);

obj[KEY]++;
console.log(obj[key]);

this.flag = 1;
this[KEY]++;
console.log(this.flag);

function getObject() {
  return obj;
}

getObject()[KEY]++;
console.log(obj[key]);

(getObject?.())[KEY]++;
console.log(obj[key]);

({ flag: 1 })[KEY]++;

var nested = { flag: { value: 1 } };
nested[KEY].value++;
console.log(nested.flag.value);
```

## prints {"mode":"minify"}: code

```
var key="flag";var obj={flag:1};obj["flag"]++;console.log(obj[key]);obj["flag"]++;console.log(obj[key]);console.log(++obj["flag"]);console.log(obj["flag"]--);console.log(--obj["flag"]);obj.flag++;console.log(obj[key]);function updateLocal(obj){obj["flag"]++;obj.flag--;return obj["flag"]}console.log(updateLocal({flag:1}));console.log(obj["flag"]);obj[KEY]++;console.log(obj[key]);this.flag=1;this[KEY]++;console.log(this.flag);function getObject(){return obj}getObject()[KEY]++;console.log(obj[key]);(getObject?.())[KEY]++;console.log(obj[key]);({flag:1})[KEY]++;var nested={flag:{value:1}};nested[KEY].value++;console.log(nested.flag.value);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
var key=`flag`,obj={flag:1};function updateLocal(o){return o.flag++,o.flag--,o.flag}function getObject(){return obj}obj.flag++;console.log(obj[key]);obj.flag++;console.log(obj[key]);console.log(++obj.flag);console.log(obj.flag--);console.log(--obj.flag);obj.flag++;console.log(obj[key]);console.log(updateLocal({flag:1}));console.log(obj.flag);obj[KEY]++;console.log(obj[key]);this.flag=1;this[KEY]++;console.log(this.flag);getObject()[KEY]++;console.log(obj[key]);(getObject?.())[KEY]++;console.log(obj[key]);({flag:1})[KEY]++;var nested={flag:{value:1}};nested[KEY].value++;console.log(nested.flag.value);
```

## prints {"mode":"copy"}: code

```
var key = "flag";
var obj = { flag: 1 };

obj["flag"]++;
console.log(obj[key]);
(obj["flag"])++;
console.log(obj[key]);
console.log(++obj["flag"]);
console.log(obj["flag"]--);
console.log(--obj["flag"]);

obj.flag++;
console.log(obj[key]);

function updateLocal(obj) {
    obj["flag"]++;
    obj.flag--;
    return obj["flag"];
}

console.log(updateLocal({ flag: 1 }));
console.log(obj["flag"]);

obj[KEY]++;
console.log(obj[key]);

this.flag = 1;
this[KEY]++;
console.log(this.flag);

function getObject() {
    return obj;
}

getObject()[KEY]++;
console.log(obj[key]);

(getObject?.())[KEY]++;
console.log(obj[key]);

({ flag: 1 })[KEY]++;

var nested = { flag: { value: 1 } };
nested[KEY].value++;
console.log(nested.flag.value);

```
