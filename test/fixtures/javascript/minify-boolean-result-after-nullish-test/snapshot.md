## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] return[20,26] string[27,32|28,31]="yes" ;[32,33] }[34,35] function[36,44] name[45,51] ([51,52] name[52,57] )[57,58] {[59,60] return[62,68] name[69,74] ==/!=/===/!==[75,77] null[78,82] &&[83,85] typeof[86,92] name[93,98] ==/!=/===/!==[99,102] string[103,111|104,110]="object" ?[112,113] name[114,120] ([120,121] )[121,122] :[123,124] false[125,130] ;[130,131] }[132,133] function[134,142] name[143,149] ([149,150] name[150,155] )[155,156] {[157,158] return[160,166] name[167,172] ==/!=/===/!==[173,175] null[176,180] &&[181,183] typeof[184,190] name[191,196] ==/!=/===/!==[197,200] string[201,209|202,208]="object" ?[210,211] num[212,213] :[214,215] num[216,217] ;[217,218] }[219,220] function[221,229] name[230,238] ([238,239] name[239,244] )[244,245] {[246,247] if[249,251] ([252,253] name[253,258] ==/!=/===/!==[259,261] null[262,266] &&[267,269] typeof[270,276] name[277,282] ==/!=/===/!==[283,286] string[287,295|288,294]="object" )[295,296] return[297,303] true[304,308] ;[308,309] return[311,317] false[318,323] ;[323,324] }[325,326] function[327,335] name[336,344] ([344,345] name[345,350] )[350,351] {[352,353] var[355,358] name[359,365] ;[365,366] if[368,370] ([371,372] name[372,377] ==/!=/===/!==[378,380] null[381,385] &&[386,388] typeof[389,395] name[396,401] ==/!=/===/!==[402,405] string[406,414|407,413]="object" )[414,415] name[416,422] =[423,424] true[425,429] ;[429,430] else[432,436] name[437,443] =[444,445] false[446,451] ;[451,452] return[454,460] name[461,467] ;[467,468] }[469,470] for[471,474] ([475,476] var[476,479] name[480,485] name[486,488] [[489,490] name[490,499] ,[499,500] null[501,505] ,[505,506] num[507,508] ,[508,509] false[510,515] ,[515,516] {[517,518] }[518,519] ,[519,520] string[521,527|522,526]="text" ][527,528] )[528,529] {[530,531] name[533,540] .[540,541] name[541,544] ([544,545] name[545,551] ([551,552] name[552,557] )[557,558] ,[558,559] name[560,566] ([566,567] name[567,572] )[572,573] ,[573,574] name[575,583] ([583,584] name[584,589] )[589,590] ,[590,591] name[592,600] ([600,601] name[601,606] )[606,607] )[607,608] ;[608,609] }[610,611] end=612
```

## parses: tree

```
Program[0,612] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,15] name="effect"
    body: BlockStatement[18,35]
      body: ReturnStatement[20,33]
        argument: Literal[27,32] value="yes" raw="\"yes\""
  body[1]: FunctionDeclaration[36,133]
    id: Identifier[45,51] name="choose"
    params: Identifier[52,57] name="value"
    body: BlockStatement[59,133]
      body: ReturnStatement[62,131]
        argument: ConditionalExpression[69,130]
          test: LogicalExpression[69,111] operator="&&"
            left: BinaryExpression[69,82] operator="!="
              left: Identifier[69,74] name="value"
              right: Literal[78,82] raw="null"
            right: BinaryExpression[86,111] operator="==="
              left: UnaryExpression[86,98] prefix operator="typeof"
                argument: Identifier[93,98] name="value"
              right: Literal[103,111] value="object" raw="\"object\""
          consequent: CallExpression[114,122]
            callee: Identifier[114,120] name="effect"
          alternate: Literal[125,130] value=false raw="false"
  body[2]: FunctionDeclaration[134,220]
    id: Identifier[143,149] name="number"
    params: Identifier[150,155] name="value"
    body: BlockStatement[157,220]
      body: ReturnStatement[160,218]
        argument: ConditionalExpression[167,217]
          test: LogicalExpression[167,209] operator="&&"
            left: BinaryExpression[167,180] operator="!="
              left: Identifier[167,172] name="value"
              right: Literal[176,180] raw="null"
            right: BinaryExpression[184,209] operator="==="
              left: UnaryExpression[184,196] prefix operator="typeof"
                argument: Identifier[191,196] name="value"
              right: Literal[201,209] value="object" raw="\"object\""
          consequent: Literal[212,213] value=1 raw="1"
          alternate: Literal[216,217] value=0 raw="0"
  body[3]: FunctionDeclaration[221,326]
    id: Identifier[230,238] name="returned"
    params: Identifier[239,244] name="value"
    body: BlockStatement[246,326]
      body[0]: IfStatement[249,309]
        test: LogicalExpression[253,295] operator="&&"
          left: BinaryExpression[253,266] operator="!="
            left: Identifier[253,258] name="value"
            right: Literal[262,266] raw="null"
          right: BinaryExpression[270,295] operator="==="
            left: UnaryExpression[270,282] prefix operator="typeof"
              argument: Identifier[277,282] name="value"
            right: Literal[287,295] value="object" raw="\"object\""
        consequent: ReturnStatement[297,309]
          argument: Literal[304,308] value=true raw="true"
      body[1]: ReturnStatement[311,324]
        argument: Literal[318,323] value=false raw="false"
  body[4]: FunctionDeclaration[327,470]
    id: Identifier[336,344] name="assigned"
    params: Identifier[345,350] name="value"
    body: BlockStatement[352,470]
      body[0]: VariableDeclaration[355,366] kind="var"
        declarations: VariableDeclarator[359,365]
          id: Identifier[359,365] name="result"
      body[1]: IfStatement[368,452]
        test: LogicalExpression[372,414] operator="&&"
          left: BinaryExpression[372,385] operator="!="
            left: Identifier[372,377] name="value"
            right: Literal[381,385] raw="null"
          right: BinaryExpression[389,414] operator="==="
            left: UnaryExpression[389,401] prefix operator="typeof"
              argument: Identifier[396,401] name="value"
            right: Literal[406,414] value="object" raw="\"object\""
        consequent: ExpressionStatement[416,430]
          expression: AssignmentExpression[416,429] operator="="
            left: Identifier[416,422] name="result"
            right: Literal[425,429] value=true raw="true"
        alternate: ExpressionStatement[437,452]
          expression: AssignmentExpression[437,451] operator="="
            left: Identifier[437,443] name="result"
            right: Literal[446,451] value=false raw="false"
      body[2]: ReturnStatement[454,468]
        argument: Identifier[461,467] name="result"
  body[5]: ForOfStatement[471,611]
    left: VariableDeclaration[476,485] kind="var"
      declarations: VariableDeclarator[480,485]
        id: Identifier[480,485] name="value"
    right: ArrayExpression[489,528]
      elements[0]: Identifier[490,499] name="undefined"
      elements[1]: Literal[501,505] raw="null"
      elements[2]: Literal[507,508] value=0 raw="0"
      elements[3]: Literal[510,515] value=false raw="false"
      elements[4]: ObjectExpression[517,519]
      elements[5]: Literal[521,527] value="text" raw="\"text\""
    body: BlockStatement[530,611]
      body: ExpressionStatement[533,609]
        expression: CallExpression[533,608]
          callee: MemberExpression[533,544]
            object: Identifier[533,540] name="console"
            property: Identifier[541,544] name="log"
          arguments[0]: CallExpression[545,558]
            callee: Identifier[545,551] name="choose"
            arguments: Identifier[552,557] name="value"
          arguments[1]: CallExpression[560,573]
            callee: Identifier[560,566] name="number"
            arguments: Identifier[567,572] name="value"
          arguments[2]: CallExpression[575,590]
            callee: Identifier[575,583] name="returned"
            arguments: Identifier[584,589] name="value"
          arguments[3]: CallExpression[592,607]
            callee: Identifier[592,600] name="assigned"
            arguments: Identifier[601,606] name="value"
```

## prints {"mode":"beautify"}: code

```
function effect() {
  return "yes";
}
function choose(value) {
  return value != null && typeof value === "object" ? effect() : false;
}
function number(value) {
  return value != null && typeof value === "object" ? 1 : 0;
}
function returned(value) {
  if (value != null && typeof value === "object") return true;
  return false;
}
function assigned(value) {
  var result;
  if (value != null && typeof value === "object") result = true; else result =
    false;
  return result;
}
for (var value of [undefined, null, 0, false, {}, "text"]) {
  console.log(choose(value), number(value), returned(value), assigned(value));
}
```

## prints {"mode":"minify"}: code

```
function effect(){return"yes"}function choose(value){return value!=null&&typeof value==="object"?effect():false}function number(value){return value!=null&&typeof value==="object"?1:0}function returned(value){if(value!=null&&typeof value==="object")return true;return false}function assigned(value){var result;if(value!=null&&typeof value==="object")result=true;else result=false;return result}for(var value of[undefined,null,0,false,{},"text"]){console.log(choose(value),number(value),returned(value),assigned(value))}
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":false},"mangle":false}: code

```
function effect(){return"yes"}function choose(value){return value&&"object"==typeof value?effect():!1}function number(value){return value&&"object"==typeof value?1:0}function returned(value){return!!(value&&"object"==typeof value)}function assigned(value){return!!(value&&"object"==typeof value)}for(var value of[void 0,null,0,!1,{},"text"])console.log(choose(value),number(value),returned(value),assigned(value));
```

## prints {"mode":"copy"}: code

```
function effect() { return "yes"; }
function choose(value) {
 return value != null && typeof value === "object" ? effect() : false;
}
function number(value) {
 return value != null && typeof value === "object" ? 1 : 0;
}
function returned(value) {
 if (value != null && typeof value === "object") return true;
 return false;
}
function assigned(value) {
 var result;
 if (value != null && typeof value === "object") result = true;
 else result = false;
 return result;
}
for (var value of [undefined, null, 0, false, {}, "text"]) {
 console.log(choose(value), number(value), returned(value), assigned(value));
}

```
