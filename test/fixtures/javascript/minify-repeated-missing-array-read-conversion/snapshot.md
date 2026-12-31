## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,25] =[26,27] string[28,30|29,29]="" ;[30,31] function[32,40] name[41,45] ([45,46] name[46,51] )[51,52] {[53,54] name[55,61] _=[62,64] name[65,70] +/-[71,72] string[73,76|74,75]="," ;[76,77] }[78,79] var[80,83] name[84,87] =[88,89] {[90,91] name[92,100] :[100,101] function[102,110] ([111,112] )[112,113] {[114,115] name[116,121] _=[122,124] num[125,126] ;[126,127] return[128,134] string[135,143|136,142]="absent" ;[143,144] }[145,146] }[147,148] ;[148,149] name[150,154] ([154,155] [[155,156] ][156,157] [[157,158] name[158,161] ][161,162] )[162,163] ;[163,164] name[165,169] ([169,170] [[170,171] ][171,172] [[172,173] name[173,176] ][176,177] )[177,178] ;[178,179] var[180,183] name[184,192] =[193,194] name[195,200] .[200,201] name[201,210] .[210,211] name[211,219] ;[219,220] name[221,226] .[226,227] name[227,236] .[236,237] name[237,245] =[246,247] function[248,256] ([257,258] )[258,259] {[260,261] name[262,267] _=[268,270] num[271,272] ;[272,273] return[274,280] string[281,289|282,288]="length" ;[289,290] }[291,292] ;[292,293] try[294,297] {[298,299] name[301,305] ([305,306] [[306,307] ][307,308] [[308,309] [[309,310] ][310,311] ][311,312] )[312,313] ;[313,314] name[316,320] ([320,321] [[321,322] ][322,323] [[323,324] [[324,325] ][325,326] ][326,327] )[327,328] ;[328,329] }[330,331] finally[332,339] {[340,341] name[343,348] .[348,349] name[349,358] .[358,359] name[359,367] =[368,369] name[370,378] ;[378,379] }[380,381] name[382,389] .[389,390] name[390,393] ([393,394] name[394,399] ,[399,400] name[401,407] )[407,408] ;[408,409] end=410
```

## parses: tree

```
Program[0,410] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: VariableDeclaration[15,31] kind="var"
    declarations: VariableDeclarator[19,30]
      id: Identifier[19,25] name="result"
      init: Literal[28,30] raw="\"\""
  body[2]: FunctionDeclaration[32,79]
    id: Identifier[41,45] name="take"
    params: Identifier[46,51] name="value"
    body: BlockStatement[53,79]
      body: ExpressionStatement[55,77]
        expression: AssignmentExpression[55,76] operator="+="
          left: Identifier[55,61] name="result"
          right: BinaryExpression[65,76] operator="+"
            left: Identifier[65,70] name="value"
            right: Literal[73,76] value="," raw="\",\""
  body[3]: VariableDeclaration[80,149] kind="var"
    declarations: VariableDeclarator[84,148]
      id: Identifier[84,87] name="key"
      init: ObjectExpression[90,148]
        properties: Property[92,146] kind="init"
          key: Identifier[92,100] name="toString"
          value: FunctionExpression[102,146]
            body: BlockStatement[114,146]
              body[0]: ExpressionStatement[116,127]
                expression: AssignmentExpression[116,126] operator="+="
                  left: Identifier[116,121] name="calls"
                  right: Literal[125,126] value=1 raw="1"
              body[1]: ReturnStatement[128,144]
                argument: Literal[135,143] value="absent" raw="\"absent\""
  body[4]: ExpressionStatement[150,164]
    expression: CallExpression[150,163]
      callee: Identifier[150,154] name="take"
      arguments: MemberExpression[155,162] computed
        object: ArrayExpression[155,157]
        property: Identifier[158,161] name="key"
  body[5]: ExpressionStatement[165,179]
    expression: CallExpression[165,178]
      callee: Identifier[165,169] name="take"
      arguments: MemberExpression[170,177] computed
        object: ArrayExpression[170,172]
        property: Identifier[173,176] name="key"
  body[6]: VariableDeclaration[180,220] kind="var"
    declarations: VariableDeclarator[184,219]
      id: Identifier[184,192] name="original"
      init: MemberExpression[195,219]
        object: MemberExpression[195,210]
          object: Identifier[195,200] name="Array"
          property: Identifier[201,210] name="prototype"
        property: Identifier[211,219] name="toString"
  body[7]: ExpressionStatement[221,293]
    expression: AssignmentExpression[221,292] operator="="
      left: MemberExpression[221,245]
        object: MemberExpression[221,236]
          object: Identifier[221,226] name="Array"
          property: Identifier[227,236] name="prototype"
        property: Identifier[237,245] name="toString"
      right: FunctionExpression[248,292]
        body: BlockStatement[260,292]
          body[0]: ExpressionStatement[262,273]
            expression: AssignmentExpression[262,272] operator="+="
              left: Identifier[262,267] name="calls"
              right: Literal[271,272] value=1 raw="1"
          body[1]: ReturnStatement[274,290]
            argument: Literal[281,289] value="length" raw="\"length\""
  body[8]: TryStatement[294,381]
    block: BlockStatement[298,331]
      body[0]: ExpressionStatement[301,314]
        expression: CallExpression[301,313]
          callee: Identifier[301,305] name="take"
          arguments: MemberExpression[306,312] computed
            object: ArrayExpression[306,308]
            property: ArrayExpression[309,311]
      body[1]: ExpressionStatement[316,329]
        expression: CallExpression[316,328]
          callee: Identifier[316,320] name="take"
          arguments: MemberExpression[321,327] computed
            object: ArrayExpression[321,323]
            property: ArrayExpression[324,326]
    finalizer: BlockStatement[340,381]
      body: ExpressionStatement[343,379]
        expression: AssignmentExpression[343,378] operator="="
          left: MemberExpression[343,367]
            object: MemberExpression[343,358]
              object: Identifier[343,348] name="Array"
              property: Identifier[349,358] name="prototype"
            property: Identifier[359,367] name="toString"
          right: Identifier[370,378] name="original"
  body[9]: ExpressionStatement[382,409]
    expression: CallExpression[382,408]
      callee: MemberExpression[382,393]
        object: Identifier[382,389] name="console"
        property: Identifier[390,393] name="log"
      arguments[0]: Identifier[394,399] name="calls"
      arguments[1]: Identifier[401,407] name="result"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
var result = "";
function take(value) {
  result += value + ",";
}
var key = {
  toString: function () {
    calls += 1;
    return "absent";
  },
};
take([][key]);
take([][key]);
var original = Array.prototype.toString;
Array.prototype.toString = function () {
  calls += 1;
  return "length";
};
try {
  take([][[]]);
  take([][[]]);
} finally {
  Array.prototype.toString = original;
}
console.log(calls, result);
```

## prints {"mode":"minify"}: code

```
var calls=0;var result="";function take(value){result+=value+","}var key={toString:function(){calls+=1;return"absent"}};take([][key]);take([][key]);var original=Array.prototype.toString;Array.prototype.toString=function(){calls+=1;return"length"};try{take([][[]]);take([][[]])}finally{Array.prototype.toString=original}console.log(calls,result);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false,"ecma":2020}: code

```
var calls=0,result=``;function take(value){result+=value+`,`}var key={toString:function(){return calls+=1,`absent`}};take([][key]),take([][key]);var original=Array.prototype.toString;Array.prototype.toString=function(){return calls+=1,`length`};try{take([][[]]),take([][[]])}finally{Array.prototype.toString=original}console.log(calls,result);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
var result = "";
function take(value) { result += value + ","; }
var key = { toString: function () { calls += 1; return "absent"; } };
take([][key]);
take([][key]);
var original = Array.prototype.toString;
Array.prototype.toString = function () { calls += 1; return "length"; };
try {
 take([][[]]);
 take([][[]]);
} finally {
 Array.prototype.toString = original;
}
console.log(calls, result);

```
