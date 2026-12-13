## tokenizes: tokens

```
name[0,3] name[4,10] =[11,12] num[13,14] ;[14,15] name[16,19] name[20,26] =[27,28] string[29,31|30,30]="" ;[31,32] name[33,40] .[40,41] name[41,44] ([44,45] ([45,46] name[46,52] _=[53,55] num[56,57] ,[57,58] name[59,65] _=[66,68] num[69,70] )[70,71] ,[71,72] ([73,74] name[74,80] _=[81,83] num[84,85] ,[85,86] name[87,93] _=[94,96] num[97,98] )[98,99] )[99,100] ;[100,101] name[102,105] name[106,117] =[118,119] num[120,121] ;[121,122] name[123,130] .[130,131] name[131,134] ([134,135] name[135,146] _=[147,149] ([150,151] name[151,162] =[163,164] num[165,166] )[166,167] ,[167,168] name[169,180] )[180,181] ;[181,182] name[183,186] name[187,194] =[195,196] num[197,198] ;[198,199] name[200,210] .[210,211] name[211,219] ?.[219,221] name[221,224] ([224,225] name[225,232] _=[233,235] num[236,237] )[237,238] ;[238,239] name[240,247] .[247,248] name[248,251] ([251,252] name[252,259] )[259,260] ;[260,261] name[262,265] name[266,270] =[271,272] string[273,311|274,310]="abcdefghijklmnopqrstuvwxyz0123456789" ;[311,312] name[313,320] .[320,321] name[321,324] ([324,325] ([325,326] name[326,330] _=[331,333] num[334,335] ,[335,336] name[337,341] _=[342,344] num[345,346] )[346,347] ,[347,348] ([349,350] name[350,354] _=[355,357] num[358,359] ,[359,360] name[361,365] _=[366,368] num[369,370] )[370,371] ,[371,372] ([373,374] name[374,378] _=[379,381] num[382,383] ,[383,384] name[385,389] _=[390,392] num[393,394] )[394,395] ,[395,396] ([397,398] name[398,402] _=[403,405] num[406,407] ,[407,408] name[409,413] _=[414,416] num[417,418] )[418,419] )[419,420] ;[420,421] name[422,425] name[426,434] =[435,436] num[437,438] ;[438,439] function[440,448] name[449,461] ([461,462] )[462,463] {[464,465] name[467,475] =[476,477] string[478,487|479,486]="changed" ;[487,488] }[489,490] function[491,499] name[500,512] ([512,513] )[513,514] {[515,516] name[518,525] .[525,526] name[526,529] ([529,530] name[530,538] )[538,539] ;[539,540] }[541,542] name[543,550] .[550,551] name[551,554] ([554,555] ([555,556] name[556,564] _=[565,567] num[568,569] ,[569,570] name[571,579] _=[580,582] num[583,584] )[584,585] )[585,586] ;[586,587] name[588,591] name[592,598] =[599,600] num[601,602] ;[602,603] function[604,612] name[613,626] ([626,627] )[627,628] {[629,630] name[632,638] =[639,640] num[641,642] ;[642,643] }[644,645] name[646,656] .[656,657] name[657,667] =[668,669] ([670,671] )[671,672] =>[673,675] name[676,682] ;[682,683] name[684,691] .[691,692] name[692,695] ([695,696] name[696,702] _=[703,705] num[706,707] ,[707,708] name[709,719] .[719,720] name[720,730] ([730,731] )[731,732] ,[732,733] name[734,740] _=[741,743] num[744,745] )[745,746] ;[746,747] name[748,751] name[752,757] =[758,759] num[760,761] ;[761,762] function[763,771] name[772,776] ([776,777] )[777,778] {[779,780] name[782,787] ++/--[787,789] ;[789,790] return[792,798] num[799,800] ;[800,801] }[802,803] name[804,811] .[811,812] name[812,815] ([815,816] name[816,820] ([820,821] )[821,822] ?[823,824] num[825,826] :[827,828] num[829,830] )[830,831] ;[831,832] name[833,840] .[840,841] name[841,844] ([844,845] name[845,850] )[850,851] ;[851,852] end=853
```

## parses: tree

```
Program[0,853] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="let"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,10] name="number"
      init: Literal[13,14] value=0 raw="0"
  body[1]: VariableDeclaration[16,32] kind="let"
    declarations: VariableDeclarator[20,31]
      id: Identifier[20,26] name="string"
      init: Literal[29,31] raw="\"\""
  body[2]: ExpressionStatement[33,101]
    expression: CallExpression[33,100]
      callee: MemberExpression[33,44]
        object: Identifier[33,40] name="console"
        property: Identifier[41,44] name="log"
      arguments[0]: SequenceExpression[46,70]
        expressions[0]: AssignmentExpression[46,57] operator="+="
          left: Identifier[46,52] name="number"
          right: Literal[56,57] value=1 raw="1"
        expressions[1]: AssignmentExpression[59,70] operator="+="
          left: Identifier[59,65] name="number"
          right: Literal[69,70] value=2 raw="2"
      arguments[1]: SequenceExpression[74,98]
        expressions[0]: AssignmentExpression[74,85] operator="+="
          left: Identifier[74,80] name="string"
          right: Literal[84,85] value=1 raw="1"
        expressions[1]: AssignmentExpression[87,98] operator="+="
          left: Identifier[87,93] name="string"
          right: Literal[97,98] value=2 raw="2"
  body[3]: VariableDeclaration[102,122] kind="let"
    declarations: VariableDeclarator[106,121]
      id: Identifier[106,117] name="overwritten"
      init: Literal[120,121] value=1 raw="1"
  body[4]: ExpressionStatement[123,182]
    expression: CallExpression[123,181]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments[0]: AssignmentExpression[135,167] operator="+="
        left: Identifier[135,146] name="overwritten"
        right: AssignmentExpression[151,166] operator="="
          left: Identifier[151,162] name="overwritten"
          right: Literal[165,166] value=4 raw="4"
      arguments[1]: Identifier[169,180] name="overwritten"
  body[5]: VariableDeclaration[183,199] kind="let"
    declarations: VariableDeclarator[187,198]
      id: Identifier[187,194] name="skipped"
      init: Literal[197,198] value=1 raw="1"
  body[6]: ExpressionStatement[200,239]
    expression: ChainExpression[200,238]
      expression: CallExpression[200,238]
        callee: MemberExpression[200,224] optional
          object: MemberExpression[200,219]
            object: Identifier[200,210] name="globalThis"
            property: Identifier[211,219] name="receiver"
          property: Identifier[221,224] name="log"
        arguments: AssignmentExpression[225,237] operator="+="
          left: Identifier[225,232] name="skipped"
          right: Literal[236,237] value=2 raw="2"
  body[7]: ExpressionStatement[240,261]
    expression: CallExpression[240,260]
      callee: MemberExpression[240,251]
        object: Identifier[240,247] name="console"
        property: Identifier[248,251] name="log"
      arguments: Identifier[252,259] name="skipped"
  body[8]: VariableDeclaration[262,312] kind="let"
    declarations: VariableDeclarator[266,311]
      id: Identifier[266,270] name="long"
      init: Literal[273,311] value="abcdefghijklmnopqrstuvwxyz0123456789" raw="\"abcdefghijklmnopqrstuvwxyz0123456789\""
  body[9]: ExpressionStatement[313,421]
    expression: CallExpression[313,420]
      callee: MemberExpression[313,324]
        object: Identifier[313,320] name="console"
        property: Identifier[321,324] name="log"
      arguments[0]: SequenceExpression[326,346]
        expressions[0]: AssignmentExpression[326,335] operator="+="
          left: Identifier[326,330] name="long"
          right: Literal[334,335] value=1 raw="1"
        expressions[1]: AssignmentExpression[337,346] operator="+="
          left: Identifier[337,341] name="long"
          right: Literal[345,346] value=2 raw="2"
      arguments[1]: SequenceExpression[350,370]
        expressions[0]: AssignmentExpression[350,359] operator="+="
          left: Identifier[350,354] name="long"
          right: Literal[358,359] value=3 raw="3"
        expressions[1]: AssignmentExpression[361,370] operator="+="
          left: Identifier[361,365] name="long"
          right: Literal[369,370] value=4 raw="4"
      arguments[2]: SequenceExpression[374,394]
        expressions[0]: AssignmentExpression[374,383] operator="+="
          left: Identifier[374,378] name="long"
          right: Literal[382,383] value=5 raw="5"
        expressions[1]: AssignmentExpression[385,394] operator="+="
          left: Identifier[385,389] name="long"
          right: Literal[393,394] value=6 raw="6"
      arguments[3]: SequenceExpression[398,418]
        expressions[0]: AssignmentExpression[398,407] operator="+="
          left: Identifier[398,402] name="long"
          right: Literal[406,407] value=7 raw="7"
        expressions[1]: AssignmentExpression[409,418] operator="+="
          left: Identifier[409,413] name="long"
          right: Literal[417,418] value=8 raw="8"
  body[10]: VariableDeclaration[422,439] kind="let"
    declarations: VariableDeclarator[426,438]
      id: Identifier[426,434] name="captured"
      init: Literal[437,438] value=0 raw="0"
  body[11]: FunctionDeclaration[440,490]
    id: Identifier[449,461] name="unusedWriter"
    body: BlockStatement[464,490]
      body: ExpressionStatement[467,488]
        expression: AssignmentExpression[467,487] operator="="
          left: Identifier[467,475] name="captured"
          right: Literal[478,487] value="changed" raw="\"changed\""
  body[12]: FunctionDeclaration[491,542]
    id: Identifier[500,512] name="unusedReader"
    body: BlockStatement[515,542]
      body: ExpressionStatement[518,540]
        expression: CallExpression[518,539]
          callee: MemberExpression[518,529]
            object: Identifier[518,525] name="console"
            property: Identifier[526,529] name="log"
          arguments: Identifier[530,538] name="captured"
  body[13]: ExpressionStatement[543,587]
    expression: CallExpression[543,586]
      callee: MemberExpression[543,554]
        object: Identifier[543,550] name="console"
        property: Identifier[551,554] name="log"
      arguments: SequenceExpression[556,584]
        expressions[0]: AssignmentExpression[556,569] operator="+="
          left: Identifier[556,564] name="captured"
          right: Literal[568,569] value=1 raw="1"
        expressions[1]: AssignmentExpression[571,584] operator="+="
          left: Identifier[571,579] name="captured"
          right: Literal[583,584] value=2 raw="2"
  body[14]: VariableDeclaration[588,603] kind="let"
    declarations: VariableDeclarator[592,602]
      id: Identifier[592,598] name="shared"
      init: Literal[601,602] value=0 raw="0"
  body[15]: FunctionDeclaration[604,645]
    id: Identifier[613,626] name="unusedSibling"
    body: BlockStatement[629,645]
      body: ExpressionStatement[632,643]
        expression: AssignmentExpression[632,642] operator="="
          left: Identifier[632,638] name="shared"
          right: Literal[641,642] value=9 raw="9"
  body[16]: ExpressionStatement[646,683]
    expression: AssignmentExpression[646,682] operator="="
      left: MemberExpression[646,667]
        object: Identifier[646,656] name="globalThis"
        property: Identifier[657,667] name="readShared"
      right: ArrowFunctionExpression[670,682] expression
        body: Identifier[676,682] name="shared"
  body[17]: ExpressionStatement[684,747]
    expression: CallExpression[684,746]
      callee: MemberExpression[684,695]
        object: Identifier[684,691] name="console"
        property: Identifier[692,695] name="log"
      arguments[0]: AssignmentExpression[696,707] operator="+="
        left: Identifier[696,702] name="shared"
        right: Literal[706,707] value=1 raw="1"
      arguments[1]: CallExpression[709,732]
        callee: MemberExpression[709,730]
          object: Identifier[709,719] name="globalThis"
          property: Identifier[720,730] name="readShared"
      arguments[2]: AssignmentExpression[734,745] operator="+="
        left: Identifier[734,740] name="shared"
        right: Literal[744,745] value=2 raw="2"
  body[18]: VariableDeclaration[748,762] kind="let"
    declarations: VariableDeclarator[752,761]
      id: Identifier[752,757] name="calls"
      init: Literal[760,761] value=0 raw="0"
  body[19]: FunctionDeclaration[763,803]
    id: Identifier[772,776] name="bump"
    body: BlockStatement[779,803]
      body[0]: ExpressionStatement[782,790]
        expression: UpdateExpression[782,789] operator="++"
          argument: Identifier[782,787] name="calls"
      body[1]: ReturnStatement[792,801]
        argument: Literal[799,800] value=0 raw="0"
  body[20]: ExpressionStatement[804,832]
    expression: CallExpression[804,831]
      callee: MemberExpression[804,815]
        object: Identifier[804,811] name="console"
        property: Identifier[812,815] name="log"
      arguments: ConditionalExpression[816,830]
        test: CallExpression[816,822]
          callee: Identifier[816,820] name="bump"
        consequent: Literal[825,826] value=1 raw="1"
        alternate: Literal[829,830] value=2 raw="2"
  body[21]: ExpressionStatement[833,852]
    expression: CallExpression[833,851]
      callee: MemberExpression[833,844]
        object: Identifier[833,840] name="console"
        property: Identifier[841,844] name="log"
      arguments: Identifier[845,850] name="calls"
```

## prints {"mode":"beautify"}: code

```
let number = 0;
let string = "";
console.log((number += 1, number += 2), (string += 1, string += 2));
let overwritten = 1;
console.log(overwritten += overwritten = 4, overwritten);
let skipped = 1;
globalThis.receiver?.log(skipped += 2);
console.log(skipped);
let long = "abcdefghijklmnopqrstuvwxyz0123456789";
console.log(
  (long += 1, long += 2),
  (long += 3, long += 4),
  (long += 5, long += 6),
  (long += 7, long += 8)
);
let captured = 0;
function unusedWriter() {
  captured = "changed";
}
function unusedReader() {
  console.log(captured);
}
console.log((captured += 1, captured += 2));
let shared = 0;
function unusedSibling() {
  shared = 9;
}
globalThis.readShared = () => shared;
console.log(shared += 1, globalThis.readShared(), shared += 2);
let calls = 0;
function bump() {
  calls++;
  return 0;
}
console.log(bump() ? 1 : 2);
console.log(calls);
```

## prints {"mode":"minify"}: code

```
let number=0;let string="";console.log((number+=1,number+=2),(string+=1,string+=2));let overwritten=1;console.log(overwritten+=overwritten=4,overwritten);let skipped=1;globalThis.receiver?.log(skipped+=2);console.log(skipped);let long="abcdefghijklmnopqrstuvwxyz0123456789";console.log((long+=1,long+=2),(long+=3,long+=4),(long+=5,long+=6),(long+=7,long+=8));let captured=0;function unusedWriter(){captured="changed"}function unusedReader(){console.log(captured)}console.log((captured+=1,captured+=2));let shared=0;function unusedSibling(){shared=9}globalThis.readShared=()=>shared;console.log(shared+=1,globalThis.readShared(),shared+=2);let calls=0;function bump(){calls++;return 0}console.log(bump()?1:2);console.log(calls);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
console.log(3,"12");let overwritten=1;console.log(overwritten+=overwritten=4,overwritten);let skipped=1;globalThis.receiver?.log(skipped+=2),console.log(skipped);let long="abcdefghijklmnopqrstuvwxyz0123456789";console.log((long+=1,long+=2),(long+=3,long+=4),(long+=5,long+=6),(long+=7,long+=8)),console.log(3);let shared=0;globalThis.readShared=()=>shared,console.log(shared+=1,globalThis.readShared(),shared+=2);let calls=0;console.log((calls++,2)),console.log(calls);
```

## prints {"mode":"copy"}: code

```
let number = 0;
let string = "";
console.log((number += 1, number += 2), (string += 1, string += 2));
let overwritten = 1;
console.log(overwritten += (overwritten = 4), overwritten);
let skipped = 1;
globalThis.receiver?.log(skipped += 2);
console.log(skipped);
let long = "abcdefghijklmnopqrstuvwxyz0123456789";
console.log((long += 1, long += 2), (long += 3, long += 4), (long += 5, long += 6), (long += 7, long += 8));
let captured = 0;
function unusedWriter() {
	captured = "changed";
}
function unusedReader() {
	console.log(captured);
}
console.log((captured += 1, captured += 2));
let shared = 0;
function unusedSibling() {
	shared = 9;
}
globalThis.readShared = () => shared;
console.log(shared += 1, globalThis.readShared(), shared += 2);
let calls = 0;
function bump() {
	calls++;
	return 0;
}
console.log(bump() ? 1 : 2);
console.log(calls);

```
