## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] name[30,35] )[35,36] {[37,38] name[40,45] .[45,46] name[46,50] ([50,51] name[51,56] )[56,57] ;[57,58] return[60,66] name[67,72] ;[72,73] }[74,75] function[76,84] name[85,89] ([89,90] name[90,95] )[95,96] {[97,98] if[100,102] ([103,104] name[104,109] )[109,110] return[111,117] name[118,123] ;[123,124] name[126,131] =[132,133] name[134,138] ([138,139] string[139,145|140,144]="same" )[145,146] ;[146,147] return[149,155] name[156,161] ;[161,162] }[163,164] function[165,173] name[174,182] ([182,183] name[183,188] )[188,189] {[190,191] if[193,195] ([196,197] name[197,202] )[202,203] return[204,210] num[211,212] ;[212,213] name[215,220] =[221,222] name[223,227] ([227,228] string[228,238|229,237]="constant" )[238,239] ;[239,240] return[242,248] name[249,254] ;[254,255] }[256,257] function[258,266] name[267,273] ([273,274] name[274,279] )[279,280] {[281,282] if[284,286] ([287,288] name[288,293] )[293,294] return[295,301] name[302,307] .[307,308] name[308,311] ;[311,312] name[314,319] =[320,321] name[322,326] ([326,327] {[327,328] name[329,332] :[332,333] string[334,342|335,341]="member" }[343,344] )[344,345] ;[345,346] return[348,354] name[355,360] .[360,361] name[361,364] ;[364,365] }[366,367] function[368,376] name[377,384] ([384,385] name[385,390] )[390,391] {[392,393] if[395,397] ([398,399] !/~[399,400] name[400,405] )[405,406] return[407,413] name[414,419] ;[419,420] name[422,427] =[428,429] name[430,434] ([434,435] string[435,444|436,443]="negated" )[444,445] ;[445,446] return[448,454] name[455,460] ;[460,461] }[462,463] name[464,471] .[471,472] name[472,475] ([475,476] name[478,482] ([482,483] num[483,484] )[484,485] ,[485,486] name[488,492] ([492,493] num[493,494] )[494,495] ,[495,496] name[498,506] ([506,507] num[507,508] )[508,509] ,[509,510] name[512,520] ([520,521] num[521,522] )[522,523] ,[523,524] name[526,532] ([532,533] null[533,537] )[537,538] ,[538,539] name[541,547] ([547,548] {[548,549] name[550,553] :[553,554] string[555,562|556,561]="given" }[563,564] )[564,565] ,[565,566] name[568,575] ([575,576] num[576,577] )[577,578] ,[578,579] name[581,588] ([588,589] num[589,590] )[590,591] ,[591,592] name[594,599] )[600,601] ;[601,602] end=603
```

## parses: tree

```
Program[0,603] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="calls"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,75]
    id: Identifier[25,29] name="make"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,75]
      body[0]: ExpressionStatement[40,58]
        expression: CallExpression[40,57]
          callee: MemberExpression[40,50]
            object: Identifier[40,45] name="calls"
            property: Identifier[46,50] name="push"
          arguments: Identifier[51,56] name="value"
      body[1]: ReturnStatement[60,73]
        argument: Identifier[67,72] name="value"
  body[2]: FunctionDeclaration[76,164]
    id: Identifier[85,89] name="same"
    params: Identifier[90,95] name="value"
    body: BlockStatement[97,164]
      body[0]: IfStatement[100,124]
        test: Identifier[104,109] name="value"
        consequent: ReturnStatement[111,124]
          argument: Identifier[118,123] name="value"
      body[1]: ExpressionStatement[126,147]
        expression: AssignmentExpression[126,146] operator="="
          left: Identifier[126,131] name="value"
          right: CallExpression[134,146]
            callee: Identifier[134,138] name="make"
            arguments: Literal[139,145] value="same" raw="\"same\""
      body[2]: ReturnStatement[149,162]
        argument: Identifier[156,161] name="value"
  body[3]: FunctionDeclaration[165,257]
    id: Identifier[174,182] name="constant"
    params: Identifier[183,188] name="value"
    body: BlockStatement[190,257]
      body[0]: IfStatement[193,213]
        test: Identifier[197,202] name="value"
        consequent: ReturnStatement[204,213]
          argument: Literal[211,212] value=1 raw="1"
      body[1]: ExpressionStatement[215,240]
        expression: AssignmentExpression[215,239] operator="="
          left: Identifier[215,220] name="value"
          right: CallExpression[223,239]
            callee: Identifier[223,227] name="make"
            arguments: Literal[228,238] value="constant" raw="\"constant\""
      body[2]: ReturnStatement[242,255]
        argument: Identifier[249,254] name="value"
  body[4]: FunctionDeclaration[258,367]
    id: Identifier[267,273] name="member"
    params: Identifier[274,279] name="value"
    body: BlockStatement[281,367]
      body[0]: IfStatement[284,312]
        test: Identifier[288,293] name="value"
        consequent: ReturnStatement[295,312]
          argument: MemberExpression[302,311]
            object: Identifier[302,307] name="value"
            property: Identifier[308,311] name="key"
      body[1]: ExpressionStatement[314,346]
        expression: AssignmentExpression[314,345] operator="="
          left: Identifier[314,319] name="value"
          right: CallExpression[322,345]
            callee: Identifier[322,326] name="make"
            arguments: ObjectExpression[327,344]
              properties: Property[329,342] kind="init"
                key: Identifier[329,332] name="key"
                value: Literal[334,342] value="member" raw="\"member\""
      body[2]: ReturnStatement[348,365]
        argument: MemberExpression[355,364]
          object: Identifier[355,360] name="value"
          property: Identifier[361,364] name="key"
  body[5]: FunctionDeclaration[368,463]
    id: Identifier[377,384] name="negated"
    params: Identifier[385,390] name="value"
    body: BlockStatement[392,463]
      body[0]: IfStatement[395,420]
        test: UnaryExpression[399,405] prefix operator="!"
          argument: Identifier[400,405] name="value"
        consequent: ReturnStatement[407,420]
          argument: Identifier[414,419] name="value"
      body[1]: ExpressionStatement[422,446]
        expression: AssignmentExpression[422,445] operator="="
          left: Identifier[422,427] name="value"
          right: CallExpression[430,445]
            callee: Identifier[430,434] name="make"
            arguments: Literal[435,444] value="negated" raw="\"negated\""
      body[2]: ReturnStatement[448,461]
        argument: Identifier[455,460] name="value"
  body[6]: ExpressionStatement[464,602]
    expression: CallExpression[464,601]
      callee: MemberExpression[464,475]
        object: Identifier[464,471] name="console"
        property: Identifier[472,475] name="log"
      arguments[0]: CallExpression[478,485]
        callee: Identifier[478,482] name="same"
        arguments: Literal[483,484] value=0 raw="0"
      arguments[1]: CallExpression[488,495]
        callee: Identifier[488,492] name="same"
        arguments: Literal[493,494] value=2 raw="2"
      arguments[2]: CallExpression[498,509]
        callee: Identifier[498,506] name="constant"
        arguments: Literal[507,508] value=0 raw="0"
      arguments[3]: CallExpression[512,523]
        callee: Identifier[512,520] name="constant"
        arguments: Literal[521,522] value=3 raw="3"
      arguments[4]: CallExpression[526,538]
        callee: Identifier[526,532] name="member"
        arguments: Literal[533,537] raw="null"
      arguments[5]: CallExpression[541,565]
        callee: Identifier[541,547] name="member"
        arguments: ObjectExpression[548,564]
          properties: Property[550,562] kind="init"
            key: Identifier[550,553] name="key"
            value: Literal[555,562] value="given" raw="\"given\""
      arguments[6]: CallExpression[568,578]
        callee: Identifier[568,575] name="negated"
        arguments: Literal[576,577] value=0 raw="0"
      arguments[7]: CallExpression[581,591]
        callee: Identifier[581,588] name="negated"
        arguments: Literal[589,590] value=4 raw="4"
      arguments[8]: Identifier[594,599] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = [];
function make(value) {
  calls.push(value);
  return value;
}
function same(value) {
  if (value) return value;
  value = make("same");
  return value;
}
function constant(value) {
  if (value) return 1;
  value = make("constant");
  return value;
}
function member(value) {
  if (value) return value.key;
  value = make({ key: "member" });
  return value.key;
}
function negated(value) {
  if (!value) return value;
  value = make("negated");
  return value;
}
console.log(
  same(0),
  same(2),
  constant(0),
  constant(3),
  member(null),
  member({ key: "given" }),
  negated(0),
  negated(4),
  calls
);
```

## prints {"mode":"minify"}: code

```
var calls=[];function make(value){calls.push(value);return value}function same(value){if(value)return value;value=make("same");return value}function constant(value){if(value)return 1;value=make("constant");return value}function member(value){if(value)return value.key;value=make({key:"member"});return value.key}function negated(value){if(!value)return value;value=make("negated");return value}console.log(same(0),same(2),constant(0),constant(3),member(null),member({key:"given"}),negated(0),negated(4),calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=[];function make(value){return calls.push(value),value}function same(value){return value?value:value=make("same")}function constant(value){return value?1:value=make("constant")}function member(value){return value?value.key:(value=make({key:"member"})).key}function negated(value){return value?value=make("negated"):value}console.log(same(0),same(2),constant(0),constant(3),member(null),member({key:"given"}),negated(0),negated(4),calls);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var calls=[];function make(e){return calls.push(e),e}function same(e){return e?e:e=make("same")}function constant(e){return e?1:e=make("constant")}function member(e){return e?e.key:(e=make({key:"member"})).key}function negated(e){return e?e=make("negated"):e}console.log(same(0),same(2),constant(0),constant(3),member(null),member({key:"given"}),negated(0),negated(4),calls);
```

## prints {"mode":"copy"}: code

```
var calls = [];
function make(value) {
	calls.push(value);
	return value;
}
function same(value) {
	if (value) return value;
	value = make("same");
	return value;
}
function constant(value) {
	if (value) return 1;
	value = make("constant");
	return value;
}
function member(value) {
	if (value) return value.key;
	value = make({ key: "member" });
	return value.key;
}
function negated(value) {
	if (!value) return value;
	value = make("negated");
	return value;
}
console.log(
	same(0),
	same(2),
	constant(0),
	constant(3),
	member(null),
	member({ key: "given" }),
	negated(0),
	negated(4),
	calls
);

```
