## tokenizes: tokens

```
comment[0,56|2,56|0,2]// const[57,62] name[63,66] =[67,68] {[69,70] name[71,78] :[78,79] false[80,85] ,[85,86] name[87,98] :[98,99] false[100,105] }[106,107] ;[107,108] [[109,110] name[110,113] .[113,114] name[114,121] ,[121,122] name[123,126] .[126,127] name[127,138] ][138,139] =[140,141] [[142,143] true[143,147] ,[147,148] true[149,153] ][153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] name[168,171] .[171,172] name[172,179] ,[179,180] name[181,184] .[184,185] name[185,196] )[196,197] ;[197,198] comment[200,254|202,254|200,202]// const[255,260] name[261,264] =[265,266] [[267,268] num[268,269] ,[269,270] num[271,272] ][272,273] ;[273,274] [[275,276] name[276,279] [[279,280] num[280,281] ][281,282] ,[282,283] name[284,287] [[287,288] num[288,289] ][289,290] ][290,291] =[292,293] [[294,295] name[295,298] [[298,299] num[299,300] ][300,301] ,[301,302] name[303,306] [[306,307] num[307,308] ][308,309] ][309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,327] )[327,328] ;[328,329] comment[331,374|333,374|331,333]// const[375,380] name[381,384] =[385,386] {[387,388] name[389,390] :[390,391] {[392,393] name[394,395] :[395,396] num[397,398] }[399,400] ,[400,401] name[402,403] :[403,404] {[405,406] name[407,408] :[408,409] num[410,411] }[412,413] }[414,415] ;[415,416] [[417,418] name[418,421] .[421,422] name[422,423] .[423,424] name[424,425] ,[425,426] name[427,430] .[430,431] name[431,432] .[432,433] name[433,434] ][434,435] =[436,437] [[438,439] num[439,441] ,[441,442] num[443,445] ][445,446] ;[446,447] name[448,455] .[455,456] name[456,459] ([459,460] name[460,463] .[463,464] name[464,465] .[465,466] name[466,467] ,[467,468] name[469,472] .[472,473] name[473,474] .[474,475] name[475,476] )[476,477] ;[477,478] comment[480,526|482,526|480,482]// const[527,532] name[533,538] =[539,540] {[541,542] name[543,547] :[547,548] false[549,554] }[555,556] ;[556,557] [[558,559] name[559,564] .[564,565] name[565,569] ][569,570] =[571,572] [[573,574] true[574,578] ][578,579] ;[579,580] name[581,588] .[588,589] name[589,592] ([592,593] name[593,598] .[598,599] name[599,603] )[603,604] ;[604,605] end=606
```

## parses: tree

```
Program[0,606] sourceType="module"
  body[0]: VariableDeclaration[57,108] kind="const"
    declarations: VariableDeclarator[63,107]
      id: Identifier[63,66] name="bin"
      init: ObjectExpression[69,107]
        properties[0]: Property[71,85] kind="init"
          key: Identifier[71,78] name="hasMore"
          value: Literal[80,85] value=false raw="false"
        properties[1]: Property[87,105] kind="init"
          key: Identifier[87,98] name="hasDisorder"
          value: Literal[100,105] value=false raw="false"
  body[1]: ExpressionStatement[109,155]
    expression: AssignmentExpression[109,154] operator="="
      left: ArrayPattern[109,139]
        elements[0]: MemberExpression[110,121]
          object: Identifier[110,113] name="bin"
          property: Identifier[114,121] name="hasMore"
        elements[1]: MemberExpression[123,138]
          object: Identifier[123,126] name="bin"
          property: Identifier[127,138] name="hasDisorder"
      right: ArrayExpression[142,154]
        elements[0]: Literal[143,147] value=true raw="true"
        elements[1]: Literal[149,153] value=true raw="true"
  body[2]: ExpressionStatement[156,198]
    expression: CallExpression[156,197]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments[0]: MemberExpression[168,179]
        object: Identifier[168,171] name="bin"
        property: Identifier[172,179] name="hasMore"
      arguments[1]: MemberExpression[181,196]
        object: Identifier[181,184] name="bin"
        property: Identifier[185,196] name="hasDisorder"
  body[3]: VariableDeclaration[255,274] kind="const"
    declarations: VariableDeclarator[261,273]
      id: Identifier[261,264] name="arr"
      init: ArrayExpression[267,273]
        elements[0]: Literal[268,269] value=1 raw="1"
        elements[1]: Literal[271,272] value=2 raw="2"
  body[4]: ExpressionStatement[275,311]
    expression: AssignmentExpression[275,310] operator="="
      left: ArrayPattern[275,291]
        elements[0]: MemberExpression[276,282] computed
          object: Identifier[276,279] name="arr"
          property: Literal[280,281] value=0 raw="0"
        elements[1]: MemberExpression[284,290] computed
          object: Identifier[284,287] name="arr"
          property: Literal[288,289] value=1 raw="1"
      right: ArrayExpression[294,310]
        elements[0]: MemberExpression[295,301] computed
          object: Identifier[295,298] name="arr"
          property: Literal[299,300] value=1 raw="1"
        elements[1]: MemberExpression[303,309] computed
          object: Identifier[303,306] name="arr"
          property: Literal[307,308] value=0 raw="0"
  body[5]: ExpressionStatement[312,329]
    expression: CallExpression[312,328]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: Identifier[324,327] name="arr"
  body[6]: VariableDeclaration[375,416] kind="const"
    declarations: VariableDeclarator[381,415]
      id: Identifier[381,384] name="obj"
      init: ObjectExpression[387,415]
        properties[0]: Property[389,400] kind="init"
          key: Identifier[389,390] name="a"
          value: ObjectExpression[392,400]
            properties: Property[394,398] kind="init"
              key: Identifier[394,395] name="x"
              value: Literal[397,398] value=0 raw="0"
        properties[1]: Property[402,413] kind="init"
          key: Identifier[402,403] name="b"
          value: ObjectExpression[405,413]
            properties: Property[407,411] kind="init"
              key: Identifier[407,408] name="y"
              value: Literal[410,411] value=0 raw="0"
  body[7]: ExpressionStatement[417,447]
    expression: AssignmentExpression[417,446] operator="="
      left: ArrayPattern[417,435]
        elements[0]: MemberExpression[418,425]
          object: MemberExpression[418,423]
            object: Identifier[418,421] name="obj"
            property: Identifier[422,423] name="a"
          property: Identifier[424,425] name="x"
        elements[1]: MemberExpression[427,434]
          object: MemberExpression[427,432]
            object: Identifier[427,430] name="obj"
            property: Identifier[431,432] name="b"
          property: Identifier[433,434] name="y"
      right: ArrayExpression[438,446]
        elements[0]: Literal[439,441] value=10 raw="10"
        elements[1]: Literal[443,445] value=20 raw="20"
  body[8]: ExpressionStatement[448,478]
    expression: CallExpression[448,477]
      callee: MemberExpression[448,459]
        object: Identifier[448,455] name="console"
        property: Identifier[456,459] name="log"
      arguments[0]: MemberExpression[460,467]
        object: MemberExpression[460,465]
          object: Identifier[460,463] name="obj"
          property: Identifier[464,465] name="a"
        property: Identifier[466,467] name="x"
      arguments[1]: MemberExpression[469,476]
        object: MemberExpression[469,474]
          object: Identifier[469,472] name="obj"
          property: Identifier[473,474] name="b"
        property: Identifier[475,476] name="y"
  body[9]: VariableDeclaration[527,557] kind="const"
    declarations: VariableDeclarator[533,556]
      id: Identifier[533,538] name="state"
      init: ObjectExpression[541,556]
        properties: Property[543,554] kind="init"
          key: Identifier[543,547] name="flag"
          value: Literal[549,554] value=false raw="false"
  body[10]: ExpressionStatement[558,580]
    expression: AssignmentExpression[558,579] operator="="
      left: ArrayPattern[558,570]
        elements: MemberExpression[559,569]
          object: Identifier[559,564] name="state"
          property: Identifier[565,569] name="flag"
      right: ArrayExpression[573,579]
        elements: Literal[574,578] value=true raw="true"
  body[11]: ExpressionStatement[581,605]
    expression: CallExpression[581,604]
      callee: MemberExpression[581,592]
        object: Identifier[581,588] name="console"
        property: Identifier[589,592] name="log"
      arguments: MemberExpression[593,603]
        object: Identifier[593,598] name="state"
        property: Identifier[599,603] name="flag"
```

## prints {"mode":"beautify"}: code

```
const bin = { hasMore: false, hasDisorder: false };
[bin.hasMore, bin.hasDisorder] = [true, true];
console.log(bin.hasMore, bin.hasDisorder);
const arr = [1, 2];
[arr[0], arr[1]] = [arr[1], arr[0]];
console.log(arr);
const obj = { a: { x: 0 }, b: { y: 0 } };
[obj.a.x, obj.b.y] = [10, 20];
console.log(obj.a.x, obj.b.y);
const state = { flag: false };
[state.flag] = [true];
console.log(state.flag);
```

## prints {"mode":"minify"}: code

```
const bin={hasMore:false,hasDisorder:false};[bin.hasMore,bin.hasDisorder]=[true,true];console.log(bin.hasMore,bin.hasDisorder);const arr=[1,2];[arr[0],arr[1]]=[arr[1],arr[0]];console.log(arr);const obj={a:{x:0},b:{y:0}};[obj.a.x,obj.b.y]=[10,20];console.log(obj.a.x,obj.b.y);const state={flag:false};[state.flag]=[true];console.log(state.flag);
```

## prints {"compress":{"defaults":true,"booleans":true,"properties":true,"evaluate":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
const bin={hasMore:!1,hasDisorder:!1};[bin.hasMore,bin.hasDisorder]=[!0,!0];console.log(bin.hasMore,bin.hasDisorder);const arr=[1,2];[arr[0],arr[1]]=[arr[1],arr[0]];console.log(arr);const obj={a:{x:0},b:{y:0}};[obj.a.x,obj.b.y]=[10,20];console.log(obj.a.x,obj.b.y);const state={flag:!1};[state.flag]=[!0];console.log(state.flag);
```

## prints {"mode":"copy"}: code

```
// Test case 1: Object property destructuring assignment
const bin = { hasMore: false, hasDisorder: false };
[bin.hasMore, bin.hasDisorder] = [true, true];
console.log(bin.hasMore, bin.hasDisorder);

// Test case 2: Array element destructuring assignment
const arr = [1, 2];
[arr[0], arr[1]] = [arr[1], arr[0]];
console.log(arr);

// Test case 3: Nested object destructuring
const obj = { a: { x: 0 }, b: { y: 0 } };
[obj.a.x, obj.b.y] = [10, 20];
console.log(obj.a.x, obj.b.y);

// Test case 4: Mixed literals and expressions
const state = { flag: false };
[state.flag] = [true];
console.log(state.flag);

```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
const bin={hasMore:!1,hasDisorder:!1};[bin.hasMore,bin.hasDisorder]=[!0,!0];console.log(bin.hasMore,bin.hasDisorder);const arr=[1,2];[arr[0],arr[1]]=[arr[1],arr[0]];console.log(arr);const obj={a:{x:0},b:{y:0}};[obj.a.x,obj.b.y]=[10,20];console.log(obj.a.x,obj.b.y);const state={flag:!1};[state.flag]=[!0];console.log(state.flag);
```
