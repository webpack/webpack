## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] num[9,10] ||[11,13] function[14,22] ([23,24] )[24,25] {[26,27] }[27,28] ;[28,29] var[30,33] name[34,41] =[42,43] null[44,48] ??[49,51] function[52,60] ([61,62] )[62,63] {[64,65] }[65,66] ;[66,67] var[68,71] name[72,79] =[80,81] void[82,86] num[87,88] ??[89,91] ([92,93] ([93,94] )[94,95] =>[96,98] num[99,100] )[100,101] ;[101,102] var[103,106] name[107,113] =[114,115] !/~[116,117] num[117,118] ?[119,120] ([121,122] )[122,123] =>[124,126] num[127,128] :[129,130] void[131,135] num[136,137] ;[137,138] var[139,142] name[143,147] =[148,149] num[150,151] ?[152,153] function[154,162] ([163,164] )[164,165] {[166,167] }[167,168] :[169,170] num[171,172] ;[172,173] var[174,177] name[178,183] =[184,185] {[186,187] [[188,189] num[189,190] ||[191,193] ([194,195] ([195,196] )[196,197] =>[198,200] num[201,202] )[202,203] ][203,204] :[204,205] num[206,207] }[208,209] ;[209,210] var[211,214] name[215,219] =[220,221] [[222,223] num[223,224] ||[225,227] ([228,229] ([229,230] )[230,231] =>[232,234] num[235,236] )[236,237] ][237,238] ;[238,239] var[240,243] name[244,252] ;[252,253] name[254,262] =[263,264] void[265,269] num[270,271] ??[272,274] class[275,280] {[281,282] }[282,283] ;[283,284] function[285,293] name[294,303] ([303,304] name[304,309] =[310,311] !/~[312,313] num[313,314] ?[315,316] ([317,318] )[318,319] =>[320,322] num[323,324] :[325,326] void[327,331] num[332,333] )[333,334] {[335,336] return[338,344] name[345,350] .[350,351] name[351,355] ;[355,356] }[357,358] var[359,362] name[363,369] =[370,371] {[372,373] name[374,379] :[379,380] null[381,385] ??[386,388] ([389,390] ([390,391] )[391,392] =>[393,395] num[396,397] )[397,398] }[399,400] ;[400,401] class[402,407] name[408,413] {[414,415] name[417,422] =[423,424] !/~[425,426] num[426,427] ?[428,429] ([430,431] )[431,432] =>[433,435] num[436,437] :[438,439] void[440,444] num[445,446] ;[446,447] }[448,449] name[450,457] .[457,458] name[458,461] ([461,462] name[462,464] .[464,465] name[465,469] ,[469,470] name[471,478] .[478,479] name[479,483] ,[483,484] name[485,492] .[492,493] name[493,497] ,[497,498] name[499,505] .[505,506] name[506,510] ,[510,511] name[512,516] .[516,517] name[517,521] ,[521,522] name[523,529] .[529,530] name[530,534] ([534,535] name[535,540] )[540,541] .[541,542] name[542,548] ,[548,549] name[550,554] [[554,555] num[555,556] ][556,557] .[557,558] name[558,562] )[562,563] ;[563,564] name[565,572] .[572,573] name[573,576] ([576,577] name[577,585] .[585,586] name[586,590] ,[590,591] name[592,601] ([601,602] )[602,603] ,[603,604] name[605,611] .[611,612] name[612,617] .[617,618] name[618,622] ,[622,623] new[624,627] name[628,633] ([633,634] )[634,635] .[635,636] name[636,641] .[641,642] name[642,646] )[646,647] ;[647,648] end=649
```

## parses: tree

```
Program[0,649] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,6] name="or"
      init: LogicalExpression[9,28] operator="||"
        left: Literal[9,10] value=0 raw="0"
        right: FunctionExpression[14,28]
          body: BlockStatement[26,28]
  body[1]: VariableDeclaration[30,67] kind="var"
    declarations: VariableDeclarator[34,66]
      id: Identifier[34,41] name="nullish"
      init: LogicalExpression[44,66] operator="??"
        left: Literal[44,48] raw="null"
        right: FunctionExpression[52,66]
          body: BlockStatement[64,66]
  body[2]: VariableDeclaration[68,102] kind="var"
    declarations: VariableDeclarator[72,101]
      id: Identifier[72,79] name="wrapped"
      init: LogicalExpression[82,101] operator="??"
        left: UnaryExpression[82,88] prefix operator="void"
          argument: Literal[87,88] value=0 raw="0"
        right: ArrowFunctionExpression[93,100] expression
          body: Literal[99,100] value=1 raw="1"
  body[3]: VariableDeclaration[103,138] kind="var"
    declarations: VariableDeclarator[107,137]
      id: Identifier[107,113] name="picked"
      init: ConditionalExpression[116,137]
        test: UnaryExpression[116,118] prefix operator="!"
          argument: Literal[117,118] value=0 raw="0"
        consequent: ArrowFunctionExpression[121,128] expression
          body: Literal[127,128] value=1 raw="1"
        alternate: UnaryExpression[131,137] prefix operator="void"
          argument: Literal[136,137] value=0 raw="0"
  body[4]: VariableDeclaration[139,173] kind="var"
    declarations: VariableDeclarator[143,172]
      id: Identifier[143,147] name="kept"
      init: ConditionalExpression[150,172]
        test: Literal[150,151] value=1 raw="1"
        consequent: FunctionExpression[154,168]
          body: BlockStatement[166,168]
        alternate: Literal[171,172] value=0 raw="0"
  body[5]: VariableDeclaration[174,210] kind="var"
    declarations: VariableDeclarator[178,209]
      id: Identifier[178,183] name="keyed"
      init: ObjectExpression[186,209]
        properties: Property[188,207] computed kind="init"
          key: LogicalExpression[189,203] operator="||"
            left: Literal[189,190] value=0 raw="0"
            right: ArrowFunctionExpression[195,202] expression
              body: Literal[201,202] value=1 raw="1"
          value: Literal[206,207] value=1 raw="1"
  body[6]: VariableDeclaration[211,239] kind="var"
    declarations: VariableDeclarator[215,238]
      id: Identifier[215,219] name="bare"
      init: ArrayExpression[222,238]
        elements: LogicalExpression[223,237] operator="||"
          left: Literal[223,224] value=0 raw="0"
          right: ArrowFunctionExpression[229,236] expression
            body: Literal[235,236] value=1 raw="1"
  body[7]: VariableDeclaration[240,253] kind="var"
    declarations: VariableDeclarator[244,252]
      id: Identifier[244,252] name="assigned"
  body[8]: ExpressionStatement[254,284]
    expression: AssignmentExpression[254,283] operator="="
      left: Identifier[254,262] name="assigned"
      right: LogicalExpression[265,283] operator="??"
        left: UnaryExpression[265,271] prefix operator="void"
          argument: Literal[270,271] value=0 raw="0"
        right: ClassExpression[275,283]
          body: ClassBody[281,283]
  body[9]: FunctionDeclaration[285,358]
    id: Identifier[294,303] name="defaulted"
    params: AssignmentPattern[304,333]
      left: Identifier[304,309] name="value"
      right: ConditionalExpression[312,333]
        test: UnaryExpression[312,314] prefix operator="!"
          argument: Literal[313,314] value=0 raw="0"
        consequent: ArrowFunctionExpression[317,324] expression
          body: Literal[323,324] value=1 raw="1"
        alternate: UnaryExpression[327,333] prefix operator="void"
          argument: Literal[332,333] value=0 raw="0"
    body: BlockStatement[335,358]
      body: ReturnStatement[338,356]
        argument: MemberExpression[345,355]
          object: Identifier[345,350] name="value"
          property: Identifier[351,355] name="name"
  body[10]: VariableDeclaration[359,401] kind="var"
    declarations: VariableDeclarator[363,400]
      id: Identifier[363,369] name="object"
      init: ObjectExpression[372,400]
        properties: Property[374,398] kind="init"
          key: Identifier[374,379] name="value"
          value: LogicalExpression[381,398] operator="??"
            left: Literal[381,385] raw="null"
            right: ArrowFunctionExpression[390,397] expression
              body: Literal[396,397] value=1 raw="1"
  body[11]: ClassDeclaration[402,449]
    id: Identifier[408,413] name="Field"
    body: ClassBody[414,449]
      body: PropertyDefinition[417,447]
        key: Identifier[417,422] name="value"
        value: ConditionalExpression[425,446]
          test: UnaryExpression[425,427] prefix operator="!"
            argument: Literal[426,427] value=0 raw="0"
          consequent: ArrowFunctionExpression[430,437] expression
            body: Literal[436,437] value=1 raw="1"
          alternate: UnaryExpression[440,446] prefix operator="void"
            argument: Literal[445,446] value=0 raw="0"
  body[12]: ExpressionStatement[450,564]
    expression: CallExpression[450,563]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments[0]: MemberExpression[462,469]
        object: Identifier[462,464] name="or"
        property: Identifier[465,469] name="name"
      arguments[1]: MemberExpression[471,483]
        object: Identifier[471,478] name="nullish"
        property: Identifier[479,483] name="name"
      arguments[2]: MemberExpression[485,497]
        object: Identifier[485,492] name="wrapped"
        property: Identifier[493,497] name="name"
      arguments[3]: MemberExpression[499,510]
        object: Identifier[499,505] name="picked"
        property: Identifier[506,510] name="name"
      arguments[4]: MemberExpression[512,521]
        object: Identifier[512,516] name="kept"
        property: Identifier[517,521] name="name"
      arguments[5]: MemberExpression[523,548]
        object: CallExpression[523,541]
          callee: MemberExpression[523,534]
            object: Identifier[523,529] name="Object"
            property: Identifier[530,534] name="keys"
          arguments: Identifier[535,540] name="keyed"
        property: Identifier[542,548] name="length"
      arguments[6]: MemberExpression[550,562]
        object: MemberExpression[550,557] computed
          object: Identifier[550,554] name="bare"
          property: Literal[555,556] value=0 raw="0"
        property: Identifier[558,562] name="name"
  body[13]: ExpressionStatement[565,648]
    expression: CallExpression[565,647]
      callee: MemberExpression[565,576]
        object: Identifier[565,572] name="console"
        property: Identifier[573,576] name="log"
      arguments[0]: MemberExpression[577,590]
        object: Identifier[577,585] name="assigned"
        property: Identifier[586,590] name="name"
      arguments[1]: CallExpression[592,603]
        callee: Identifier[592,601] name="defaulted"
      arguments[2]: MemberExpression[605,622]
        object: MemberExpression[605,617]
          object: Identifier[605,611] name="object"
          property: Identifier[612,617] name="value"
        property: Identifier[618,622] name="name"
      arguments[3]: MemberExpression[624,646]
        object: MemberExpression[624,641]
          object: NewExpression[624,635]
            callee: Identifier[628,633] name="Field"
          property: Identifier[636,641] name="value"
        property: Identifier[642,646] name="name"
```

## prints {"mode":"beautify"}: code

```
var or = 0 || function () {};
var nullish = null ?? function () {};
var wrapped = void 0 ?? (() => 1);
var picked = !0 ? () => 1 : void 0;
var kept = 1 ? function () {} : 0;
var keyed = { [0 || (() => 1)]: 1 };
var bare = [0 || (() => 1)];
var assigned;
assigned = void 0 ?? class {};
function defaulted(value = (!0 ? () => 1 : void 0)) {
  return value.name;
}
var object = { value: null ?? (() => 1) };
class Field {
  value=!0 ? () => 1 : void 0;
}
console.log(
  or.name,
  nullish.name,
  wrapped.name,
  picked.name,
  kept.name,
  Object.keys(keyed).length,
  bare[0].name
);
console.log(
  assigned.name,
  defaulted(),
  object.value.name,
  (new Field()).value.name
);
```

## prints {"mode":"minify"}: code

```
var or=0||function(){};var nullish=null??function(){};var wrapped=void 0??(()=>1);var picked=!0?()=>1:void 0;var kept=1?function(){}:0;var keyed={[0||(()=>1)]:1};var bare=[0||(()=>1)];var assigned;assigned=void 0??class{};function defaulted(value=(!0?()=>1:void 0)){return value.name}var object={value:null??(()=>1)};class Field{value=!0?()=>1:void 0}console.log(or.name,nullish.name,wrapped.name,picked.name,kept.name,Object.keys(keyed).length,bare[0].name);console.log(assigned.name,defaulted(),object.value.name,(new Field).value.name);
```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
var or=(0,function(){}),nullish=(0,function(){}),wrapped=(0,()=>1),picked=(0,()=>1),kept=(0,function(){}),keyed={[()=>1]:1},bare=[()=>1],assigned=(0,class{});function defaulted(value=(0,()=>1)){return value.name}var object={value:(0,()=>1)};class Field{value=(0,()=>1)}console.log(or.name,nullish.name,wrapped.name,picked.name,kept.name,Object.keys(keyed).length,bare[0].name),console.log(assigned.name,defaulted(),object.value.name,(new Field).value.name);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var or=function(){},nullish=function(){},wrapped=()=>1,picked=()=>1,kept=function(){},keyed={[()=>1]:1},bare=[()=>1],assigned=class{};function defaulted(value=()=>1){return value.name}var object={value:()=>1};class Field{value=()=>1}console.log(or.name,nullish.name,wrapped.name,picked.name,kept.name,Object.keys(keyed).length,bare[0].name),console.log(assigned.name,defaulted(),object.value.name,(new Field).value.name);
```

## prints {"mode":"copy"}: code

```
var or = 0 || function () {};
var nullish = null ?? function () {};
var wrapped = void 0 ?? (() => 1);
var picked = !0 ? () => 1 : void 0;
var kept = 1 ? function () {} : 0;
var keyed = { [0 || (() => 1)]: 1 };
var bare = [0 || (() => 1)];
var assigned;
assigned = void 0 ?? class {};
function defaulted(value = !0 ? () => 1 : void 0) {
	return value.name;
}
var object = { value: null ?? (() => 1) };
class Field {
	value = !0 ? () => 1 : void 0;
}
console.log(or.name, nullish.name, wrapped.name, picked.name, kept.name, Object.keys(keyed).length, bare[0].name);
console.log(assigned.name, defaulted(), object.value.name, new Field().value.name);

```
