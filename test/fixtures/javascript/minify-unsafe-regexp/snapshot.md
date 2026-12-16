## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] regexp[32,36|33,35]=/\s/ ;[36,37] name[39,46] .[46,47] name[47,50] ([50,51] name[51,56] .[56,57] name[57,63] )[63,64] ;[64,65] return[67,73] string[74,81|75,80]="a b c" .[81,82] name[82,87] ([87,88] name[88,93] )[93,94] [[94,95] num[95,96] ][96,97] ;[97,98] }[99,100] function[101,109] name[110,116] ([116,117] )[117,118] {[119,120] var[122,125] name[126,133] =[134,135] regexp[136,140|137,138|139,140]=/a/g ;[140,141] name[143,150] .[150,151] name[151,155] ([155,156] string[156,160|157,159]="aa" )[160,161] ;[161,162] return[164,170] name[171,178] .[178,179] name[179,188] ;[188,189] }[190,191] function[192,200] name[201,209] ([209,210] )[210,211] {[212,213] var[215,218] name[219,225] =[226,227] regexp[228,232|229,231]=/\s/ ;[232,233] name[235,241] .[241,242] name[242,247] =[248,249] string[250,256|251,255]="kept" ;[256,257] return[259,265] name[266,272] .[272,273] name[273,278] ;[278,279] }[280,281] function[282,290] name[291,296] ([296,297] )[297,298] {[299,300] var[302,305] name[306,312] =[313,314] regexp[315,319|316,318]=/\d/ ;[319,320] name[322,328] .[328,329] name[329,338] =[339,340] num[341,342] ;[342,343] return[345,351] name[352,358] .[358,359] name[359,368] ;[368,369] }[370,371] function[372,380] name[381,385] ([385,386] )[386,387] {[388,389] var[391,394] name[395,399] =[400,401] regexp[402,405|403,404]=/x/ ;[405,406] return[408,414] name[415,419] ==/!=/===/!==[420,423] name[424,428] ;[428,429] }[430,431] name[432,439] .[439,440] name[440,443] ([443,444] name[444,449] ([449,450] )[450,451] ,[451,452] name[453,459] ([459,460] )[460,461] ,[461,462] name[463,471] ([471,472] )[472,473] ,[473,474] name[475,480] ([480,481] )[481,482] ,[482,483] name[484,488] ([488,489] )[489,490] )[490,491] ;[491,492] end=493
```

## parses: tree

```
Program[0,493] sourceType="module"
  body[0]: FunctionDeclaration[0,100]
    id: Identifier[9,14] name="split"
    body: BlockStatement[17,100]
      body[0]: VariableDeclaration[20,37] kind="var"
        declarations: VariableDeclarator[24,36]
          id: Identifier[24,29] name="space"
          init: Literal[32,36] raw="/\\s/"
      body[1]: ExpressionStatement[39,65]
        expression: CallExpression[39,64]
          callee: MemberExpression[39,50]
            object: Identifier[39,46] name="console"
            property: Identifier[47,50] name="log"
          arguments: MemberExpression[51,63]
            object: Identifier[51,56] name="space"
            property: Identifier[57,63] name="source"
      body[2]: ReturnStatement[67,98]
        argument: MemberExpression[74,97] computed
          object: CallExpression[74,94]
            callee: MemberExpression[74,87]
              object: Literal[74,81] value="a b c" raw="\"a b c\""
              property: Identifier[82,87] name="split"
            arguments: Identifier[88,93] name="space"
          property: Literal[95,96] value=1 raw="1"
  body[1]: FunctionDeclaration[101,191]
    id: Identifier[110,116] name="global"
    body: BlockStatement[119,191]
      body[0]: VariableDeclaration[122,141] kind="var"
        declarations: VariableDeclarator[126,140]
          id: Identifier[126,133] name="letters"
          init: Literal[136,140] raw="/a/g"
      body[1]: ExpressionStatement[143,162]
        expression: CallExpression[143,161]
          callee: MemberExpression[143,155]
            object: Identifier[143,150] name="letters"
            property: Identifier[151,155] name="test"
          arguments: Literal[156,160] value="aa" raw="\"aa\""
      body[2]: ReturnStatement[164,189]
        argument: MemberExpression[171,188]
          object: Identifier[171,178] name="letters"
          property: Identifier[179,188] name="lastIndex"
  body[2]: FunctionDeclaration[192,281]
    id: Identifier[201,209] name="property"
    body: BlockStatement[212,281]
      body[0]: VariableDeclaration[215,233] kind="var"
        declarations: VariableDeclarator[219,232]
          id: Identifier[219,225] name="tagged"
          init: Literal[228,232] raw="/\\s/"
      body[1]: ExpressionStatement[235,257]
        expression: AssignmentExpression[235,256] operator="="
          left: MemberExpression[235,247]
            object: Identifier[235,241] name="tagged"
            property: Identifier[242,247] name="label"
          right: Literal[250,256] value="kept" raw="\"kept\""
      body[2]: ReturnStatement[259,279]
        argument: MemberExpression[266,278]
          object: Identifier[266,272] name="tagged"
          property: Identifier[273,278] name="label"
  body[3]: FunctionDeclaration[282,371]
    id: Identifier[291,296] name="index"
    body: BlockStatement[299,371]
      body[0]: VariableDeclaration[302,320] kind="var"
        declarations: VariableDeclarator[306,319]
          id: Identifier[306,312] name="digits"
          init: Literal[315,319] raw="/\\d/"
      body[1]: ExpressionStatement[322,343]
        expression: AssignmentExpression[322,342] operator="="
          left: MemberExpression[322,338]
            object: Identifier[322,328] name="digits"
            property: Identifier[329,338] name="lastIndex"
          right: Literal[341,342] value=3 raw="3"
      body[2]: ReturnStatement[345,369]
        argument: MemberExpression[352,368]
          object: Identifier[352,358] name="digits"
          property: Identifier[359,368] name="lastIndex"
  body[4]: FunctionDeclaration[372,431]
    id: Identifier[381,385] name="same"
    body: BlockStatement[388,431]
      body[0]: VariableDeclaration[391,406] kind="var"
        declarations: VariableDeclarator[395,405]
          id: Identifier[395,399] name="once"
          init: Literal[402,405] raw="/x/"
      body[1]: ReturnStatement[408,429]
        argument: BinaryExpression[415,428] operator="==="
          left: Identifier[415,419] name="once"
          right: Identifier[424,428] name="once"
  body[5]: ExpressionStatement[432,492]
    expression: CallExpression[432,491]
      callee: MemberExpression[432,443]
        object: Identifier[432,439] name="console"
        property: Identifier[440,443] name="log"
      arguments[0]: CallExpression[444,451]
        callee: Identifier[444,449] name="split"
      arguments[1]: CallExpression[453,461]
        callee: Identifier[453,459] name="global"
      arguments[2]: CallExpression[463,473]
        callee: Identifier[463,471] name="property"
      arguments[3]: CallExpression[475,482]
        callee: Identifier[475,480] name="index"
      arguments[4]: CallExpression[484,490]
        callee: Identifier[484,488] name="same"
```

## prints {"mode":"beautify"}: code

```
function split() {
  var space = /\s/;
  console.log(space.source);
  return "a b c".split(space)[1];
}
function global() {
  var letters = /a/g;
  letters.test("aa");
  return letters.lastIndex;
}
function property() {
  var tagged = /\s/;
  tagged.label = "kept";
  return tagged.label;
}
function index() {
  var digits = /\d/;
  digits.lastIndex = 3;
  return digits.lastIndex;
}
function same() {
  var once = /x/;
  return once === once;
}
console.log(split(), global(), property(), index(), same());
```

## prints {"mode":"minify"}: code

```
function split(){var space=/\s/;console.log(space.source);return"a b c".split(space)[1]}function global(){var letters=/a/g;letters.test("aa");return letters.lastIndex}function property(){var tagged=/\s/;tagged.label="kept";return tagged.label}function index(){var digits=/\d/;digits.lastIndex=3;return digits.lastIndex}function same(){var once=/x/;return once===once}console.log(split(),global(),property(),index(),same());
```

## prints {"mode":"minify","compress":{"unsafe_regexp":true},"mangle":false}: code

```
function split(){console.log(/\s/.source);return"a b c".split(/\s/)[1]}function global(){var letters=/a/g;return letters.test("aa"),letters.lastIndex}function property(){var tagged=/\s/;return tagged.label="kept",tagged.label}function index(){var digits=/\d/;return digits.lastIndex=3,digits.lastIndex}function same(){return!0}console.log(split(),global(),property(),index(),same());
```

## prints {"mode":"copy"}: code

```
function split() {
	var space = /\s/;
	console.log(space.source);
	return "a b c".split(space)[1];
}
function global() {
	var letters = /a/g;
	letters.test("aa");
	return letters.lastIndex;
}
function property() {
	var tagged = /\s/;
	tagged.label = "kept";
	return tagged.label;
}
function index() {
	var digits = /\d/;
	digits.lastIndex = 3;
	return digits.lastIndex;
}
function same() {
	var once = /x/;
	return once === once;
}
console.log(split(), global(), property(), index(), same());

```
