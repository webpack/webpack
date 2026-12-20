## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,24] )[24,25] {[26,27] name[29,32] name[33,38] =[39,40] {[41,42] name[43,50] :[50,51] ([52,53] )[53,54] =>[55,57] name[58,65] ([65,66] string[66,75|67,74]="postfix" )[75,76] }[77,78] ;[78,79] name[81,86] ++/--[86,88] ;[88,89] }[90,91] function[93,101] name[102,108] ([108,109] name[109,116] )[116,117] {[118,119] name[121,124] name[125,130] =[131,132] {[133,134] name[135,142] :[142,143] ([144,145] )[145,146] =>[147,149] name[150,157] ([157,158] string[158,166|159,165]="prefix" )[166,167] }[168,169] ;[169,170] ++/--[172,174] name[174,179] ;[179,180] }[181,182] function[184,192] name[193,201] ([201,202] name[202,209] )[209,210] {[211,212] name[214,217] name[218,223] =[224,225] {[226,227] name[228,235] :[235,236] ([237,238] )[238,239] =>[240,242] name[243,250] ([250,251] string[251,261|252,260]="compound" )[261,262] }[263,264] ;[264,265] name[267,272] _=[273,275] num[276,277] ;[277,278] }[279,280] function[282,290] name[291,303] ([303,304] name[304,311] )[311,312] {[313,314] name[316,319] name[320,325] =[326,327] {[328,329] name[330,335] :[335,336] {[337,338] name[339,346] :[346,347] ([348,349] )[349,350] =>[351,353] name[354,361] ([361,362] string[362,377|363,376]="member update" )[377,378] }[379,380] }[381,382] ;[382,383] return[385,391] name[392,399] ([399,400] string[400,415|401,414]="before update" )[415,416] +/-[417,418] name[419,424] .[424,425] name[425,430] ++/--[430,432] ;[432,433] }[434,435] function[437,445] name[446,462] ([462,463] name[463,470] )[470,471] {[472,473] name[475,478] name[479,484] =[485,486] {[487,488] name[489,494] :[494,495] {[496,497] name[498,505] :[505,506] ([507,508] )[508,509] =>[510,512] name[513,520] ([520,521] string[521,540|522,539]="member assignment" )[540,541] }[542,543] }[544,545] ;[545,546] return[548,554] name[555,562] ([562,563] string[563,582|564,581]="before assignment" )[582,583] +/-[584,585] ([586,587] name[587,592] .[592,593] name[593,598] _=[599,601] num[602,603] )[603,604] ;[604,605] }[606,607] name[609,616] ([616,617] name[617,624] .[624,625] name[625,628] )[628,629] ;[629,630] name[631,637] ([637,638] name[638,645] .[645,646] name[646,649] )[649,650] ;[650,651] name[652,660] ([660,661] name[661,668] .[668,669] name[669,672] )[672,673] ;[673,674] name[675,687] ([687,688] name[688,695] .[695,696] name[696,699] )[699,700] ;[700,701] name[702,718] ([718,719] name[719,726] .[726,727] name[727,730] )[730,731] ;[731,732] end=733
```

## parses: tree

```
Program[0,733] sourceType="module"
  body[0]: FunctionDeclaration[0,91]
    id: Identifier[9,16] name="postfix"
    params: Identifier[17,24] name="convert"
    body: BlockStatement[26,91]
      body[0]: VariableDeclaration[29,79] kind="let"
        declarations: VariableDeclarator[33,78]
          id: Identifier[33,38] name="value"
          init: ObjectExpression[41,78]
            properties: Property[43,76] kind="init"
              key: Identifier[43,50] name="valueOf"
              value: ArrowFunctionExpression[52,76] expression
                body: CallExpression[58,76]
                  callee: Identifier[58,65] name="convert"
                  arguments: Literal[66,75] value="postfix" raw="\"postfix\""
      body[1]: ExpressionStatement[81,89]
        expression: UpdateExpression[81,88] operator="++"
          argument: Identifier[81,86] name="value"
  body[1]: FunctionDeclaration[93,182]
    id: Identifier[102,108] name="prefix"
    params: Identifier[109,116] name="convert"
    body: BlockStatement[118,182]
      body[0]: VariableDeclaration[121,170] kind="let"
        declarations: VariableDeclarator[125,169]
          id: Identifier[125,130] name="value"
          init: ObjectExpression[133,169]
            properties: Property[135,167] kind="init"
              key: Identifier[135,142] name="valueOf"
              value: ArrowFunctionExpression[144,167] expression
                body: CallExpression[150,167]
                  callee: Identifier[150,157] name="convert"
                  arguments: Literal[158,166] value="prefix" raw="\"prefix\""
      body[1]: ExpressionStatement[172,180]
        expression: UpdateExpression[172,179] prefix operator="++"
          argument: Identifier[174,179] name="value"
  body[2]: FunctionDeclaration[184,280]
    id: Identifier[193,201] name="compound"
    params: Identifier[202,209] name="convert"
    body: BlockStatement[211,280]
      body[0]: VariableDeclaration[214,265] kind="let"
        declarations: VariableDeclarator[218,264]
          id: Identifier[218,223] name="value"
          init: ObjectExpression[226,264]
            properties: Property[228,262] kind="init"
              key: Identifier[228,235] name="valueOf"
              value: ArrowFunctionExpression[237,262] expression
                body: CallExpression[243,262]
                  callee: Identifier[243,250] name="convert"
                  arguments: Literal[251,261] value="compound" raw="\"compound\""
      body[1]: ExpressionStatement[267,278]
        expression: AssignmentExpression[267,277] operator="+="
          left: Identifier[267,272] name="value"
          right: Literal[276,277] value=2 raw="2"
  body[3]: FunctionDeclaration[282,435]
    id: Identifier[291,303] name="memberUpdate"
    params: Identifier[304,311] name="convert"
    body: BlockStatement[313,435]
      body[0]: VariableDeclaration[316,383] kind="let"
        declarations: VariableDeclarator[320,382]
          id: Identifier[320,325] name="value"
          init: ObjectExpression[328,382]
            properties: Property[330,380] kind="init"
              key: Identifier[330,335] name="field"
              value: ObjectExpression[337,380]
                properties: Property[339,378] kind="init"
                  key: Identifier[339,346] name="valueOf"
                  value: ArrowFunctionExpression[348,378] expression
                    body: CallExpression[354,378]
                      callee: Identifier[354,361] name="convert"
                      arguments: Literal[362,377] value="member update" raw="\"member update\""
      body[1]: ReturnStatement[385,433]
        argument: BinaryExpression[392,432] operator="+"
          left: CallExpression[392,416]
            callee: Identifier[392,399] name="convert"
            arguments: Literal[400,415] value="before update" raw="\"before update\""
          right: UpdateExpression[419,432] operator="++"
            argument: MemberExpression[419,430]
              object: Identifier[419,424] name="value"
              property: Identifier[425,430] name="field"
  body[4]: FunctionDeclaration[437,607]
    id: Identifier[446,462] name="memberAssignment"
    params: Identifier[463,470] name="convert"
    body: BlockStatement[472,607]
      body[0]: VariableDeclaration[475,546] kind="let"
        declarations: VariableDeclarator[479,545]
          id: Identifier[479,484] name="value"
          init: ObjectExpression[487,545]
            properties: Property[489,543] kind="init"
              key: Identifier[489,494] name="field"
              value: ObjectExpression[496,543]
                properties: Property[498,541] kind="init"
                  key: Identifier[498,505] name="valueOf"
                  value: ArrowFunctionExpression[507,541] expression
                    body: CallExpression[513,541]
                      callee: Identifier[513,520] name="convert"
                      arguments: Literal[521,540] value="member assignment" raw="\"member assignment\""
      body[1]: ReturnStatement[548,605]
        argument: BinaryExpression[555,604] operator="+"
          left: CallExpression[555,583]
            callee: Identifier[555,562] name="convert"
            arguments: Literal[563,582] value="before assignment" raw="\"before assignment\""
          right: AssignmentExpression[587,603] operator="+="
            left: MemberExpression[587,598]
              object: Identifier[587,592] name="value"
              property: Identifier[593,598] name="field"
            right: Literal[602,603] value=2 raw="2"
  body[5]: ExpressionStatement[609,630]
    expression: CallExpression[609,629]
      callee: Identifier[609,616] name="postfix"
      arguments: MemberExpression[617,628]
        object: Identifier[617,624] name="console"
        property: Identifier[625,628] name="log"
  body[6]: ExpressionStatement[631,651]
    expression: CallExpression[631,650]
      callee: Identifier[631,637] name="prefix"
      arguments: MemberExpression[638,649]
        object: Identifier[638,645] name="console"
        property: Identifier[646,649] name="log"
  body[7]: ExpressionStatement[652,674]
    expression: CallExpression[652,673]
      callee: Identifier[652,660] name="compound"
      arguments: MemberExpression[661,672]
        object: Identifier[661,668] name="console"
        property: Identifier[669,672] name="log"
  body[8]: ExpressionStatement[675,701]
    expression: CallExpression[675,700]
      callee: Identifier[675,687] name="memberUpdate"
      arguments: MemberExpression[688,699]
        object: Identifier[688,695] name="console"
        property: Identifier[696,699] name="log"
  body[9]: ExpressionStatement[702,732]
    expression: CallExpression[702,731]
      callee: Identifier[702,718] name="memberAssignment"
      arguments: MemberExpression[719,730]
        object: Identifier[719,726] name="console"
        property: Identifier[727,730] name="log"
```

## prints {"mode":"beautify"}: code

```
function postfix(convert) {
  let value = { valueOf: () => convert("postfix") };
  value++;
}

function prefix(convert) {
  let value = { valueOf: () => convert("prefix") };
  ++value;
}

function compound(convert) {
  let value = { valueOf: () => convert("compound") };
  value += 2;
}

function memberUpdate(convert) {
  let value = { field: { valueOf: () => convert("member update") } };
  return convert("before update") + value.field++;
}

function memberAssignment(convert) {
  let value = { field: { valueOf: () => convert("member assignment") } };
  return convert("before assignment") + (value.field += 2);
}

postfix(console.log);
prefix(console.log);
compound(console.log);
memberUpdate(console.log);
memberAssignment(console.log);
```

## prints {"mode":"minify"}: code

```
function postfix(convert){let value={valueOf:()=>convert("postfix")};value++}function prefix(convert){let value={valueOf:()=>convert("prefix")};++value}function compound(convert){let value={valueOf:()=>convert("compound")};value+=2}function memberUpdate(convert){let value={field:{valueOf:()=>convert("member update")}};return convert("before update")+value.field++}function memberAssignment(convert){let value={field:{valueOf:()=>convert("member assignment")}};return convert("before assignment")+(value.field+=2)}postfix(console.log);prefix(console.log);compound(console.log);memberUpdate(console.log);memberAssignment(console.log);
```

## prints {"mode":"minify","compress":{"passes":2}}: code

```
function postfix(e){let o={valueOf:()=>e("postfix")};o++}function prefix(e){let o={valueOf:()=>e("prefix")};++o}function compound(e){let o={valueOf:()=>e("compound")};o+=2}function memberUpdate(e){return e("before update")+{field:{valueOf:()=>e("member update")}}.field++}function memberAssignment(e){return e("before assignment")+({field:{valueOf:()=>e("member assignment")}}.field+=2)}postfix(console.log),prefix(console.log),compound(console.log),memberUpdate(console.log),memberAssignment(console.log);
```

## prints {"mode":"copy"}: code

```
function postfix(convert) {
	let value = { valueOf: () => convert("postfix") };
	value++;
}

function prefix(convert) {
	let value = { valueOf: () => convert("prefix") };
	++value;
}

function compound(convert) {
	let value = { valueOf: () => convert("compound") };
	value += 2;
}

function memberUpdate(convert) {
	let value = { field: { valueOf: () => convert("member update") } };
	return convert("before update") + value.field++;
}

function memberAssignment(convert) {
	let value = { field: { valueOf: () => convert("member assignment") } };
	return convert("before assignment") + (value.field += 2);
}

postfix(console.log);
prefix(console.log);
compound(console.log);
memberUpdate(console.log);
memberAssignment(console.log);

```
