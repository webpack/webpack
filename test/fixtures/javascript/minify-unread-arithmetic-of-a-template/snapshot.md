## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] }[23,24] ;[24,25] name[26,27] [[27,28] name[28,34] .[34,35] name[35,46] ][46,47] =[48,49] function[50,58] ([59,60] )[60,61] {[62,63] name[65,68] .[68,69] name[69,73] ([73,74] string[74,77|75,76]="a" )[77,78] ;[78,79] return[81,87] string[88,91|89,90]="a" ;[91,92] }[93,94] ;[94,95] var[96,99] name[100,101] =[102,103] {[104,105] name[107,114] :[114,115] function[116,124] ([125,126] )[126,127] {[128,129] name[132,135] .[135,136] name[136,140] ([140,141] string[141,150|142,149]="valueOf" )[150,151] ;[151,152] return[155,161] num[162,163] ;[163,164] }[166,167] }[168,169] ;[169,170] function[171,179] name[180,183] ([183,184] )[184,185] {[186,187] name[189,192] .[192,193] name[193,197] ([197,198] string[198,203|199,202]="foo" )[203,204] ;[204,205] return[207,213] name[214,215] ;[215,216] }[217,218] `[219,220] template[220,221] ${[221,223] name[223,224] }[224,225] template[225,225] `[225,226] +/-[227,228] true[229,233] ;[233,234] false[235,240] +/-[241,242] `[243,244] template[244,245] ${[245,247] name[247,248] }[248,249] template[249,249] `[249,250] ;[250,251] `[252,253] template[253,254] ${[254,256] name[256,257] }[257,258] template[258,258] `[258,259] +/-[260,261] !/~[262,263] num[263,264] ;[264,265] ([266,267] `[267,268] template[268,269] ${[269,271] !/~[271,272] name[272,275] ([275,276] )[276,277] }[277,278] template[278,278] `[278,279] |[280,281] num[282,283] )[283,284] |[285,286] num[287,288] ;[288,289] ([290,291] `[291,292] template[292,293] ${[293,295] !/~[295,296] name[296,299] ([299,300] )[300,301] }[301,302] template[302,302] `[302,303] |[304,305] num[306,307] )[307,308] |[309,310] num[311,312] ;[312,313] name[314,321] .[321,322] name[322,325] ([325,326] name[326,329] .[329,330] name[330,334] ([334,335] )[335,336] )[336,337] ;[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,25] kind="var"
    declarations: VariableDeclarator[18,24]
      id: Identifier[18,19] name="a"
      init: ObjectExpression[22,24]
  body[2]: ExpressionStatement[26,95]
    expression: AssignmentExpression[26,94] operator="="
      left: MemberExpression[26,47] computed
        object: Identifier[26,27] name="a"
        property: MemberExpression[28,46]
          object: Identifier[28,34] name="Symbol"
          property: Identifier[35,46] name="toPrimitive"
      right: FunctionExpression[50,94]
        body: BlockStatement[62,94]
          body[0]: ExpressionStatement[65,79]
            expression: CallExpression[65,78]
              callee: MemberExpression[65,73]
                object: Identifier[65,68] name="log"
                property: Identifier[69,73] name="push"
              arguments: Literal[74,77] value="a" raw="\"a\""
          body[1]: ReturnStatement[81,92]
            argument: Literal[88,91] value="a" raw="\"a\""
  body[3]: VariableDeclaration[96,170] kind="var"
    declarations: VariableDeclarator[100,169]
      id: Identifier[100,101] name="o"
      init: ObjectExpression[104,169]
        properties: Property[107,167] kind="init"
          key: Identifier[107,114] name="valueOf"
          value: FunctionExpression[116,167]
            body: BlockStatement[128,167]
              body[0]: ExpressionStatement[132,152]
                expression: CallExpression[132,151]
                  callee: MemberExpression[132,140]
                    object: Identifier[132,135] name="log"
                    property: Identifier[136,140] name="push"
                  arguments: Literal[141,150] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[155,164]
                argument: Literal[162,163] value=1 raw="1"
  body[4]: FunctionDeclaration[171,218]
    id: Identifier[180,183] name="foo"
    body: BlockStatement[186,218]
      body[0]: ExpressionStatement[189,205]
        expression: CallExpression[189,204]
          callee: MemberExpression[189,197]
            object: Identifier[189,192] name="log"
            property: Identifier[193,197] name="push"
          arguments: Literal[198,203] value="foo" raw="\"foo\""
      body[1]: ReturnStatement[207,216]
        argument: Identifier[214,215] name="o"
  body[5]: ExpressionStatement[219,234]
    expression: BinaryExpression[219,233] operator="+"
      left: TemplateLiteral[219,226]
        quasis[0]: TemplateElement[220,221] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[225,225] value={"raw":"","cooked":""} tail
        expressions: Identifier[223,224] name="a"
      right: Literal[229,233] value=true raw="true"
  body[6]: ExpressionStatement[235,251]
    expression: BinaryExpression[235,250] operator="+"
      left: Literal[235,240] value=false raw="false"
      right: TemplateLiteral[243,250]
        quasis[0]: TemplateElement[244,245] value={"raw":"y","cooked":"y"}
        quasis[1]: TemplateElement[249,249] value={"raw":"","cooked":""} tail
        expressions: Identifier[247,248] name="a"
  body[7]: ExpressionStatement[252,265]
    expression: BinaryExpression[252,264] operator="-"
      left: TemplateLiteral[252,259]
        quasis[0]: TemplateElement[253,254] value={"raw":"z","cooked":"z"}
        quasis[1]: TemplateElement[258,258] value={"raw":"","cooked":""} tail
        expressions: Identifier[256,257] name="a"
      right: UnaryExpression[262,264] prefix operator="!"
        argument: Literal[263,264] value=0 raw="0"
  body[8]: ExpressionStatement[266,289]
    expression: BinaryExpression[266,288] operator="|"
      left: BinaryExpression[267,283] operator="|"
        left: TemplateLiteral[267,279]
          quasis[0]: TemplateElement[268,269] value={"raw":"x","cooked":"x"}
          quasis[1]: TemplateElement[278,278] value={"raw":"","cooked":""} tail
          expressions: UnaryExpression[271,277] prefix operator="!"
            argument: CallExpression[272,277]
              callee: Identifier[272,275] name="foo"
        right: Literal[282,283] value=1 raw="1"
      right: Literal[287,288] value=2 raw="2"
  body[9]: ExpressionStatement[290,313]
    expression: BinaryExpression[290,312] operator="|"
      left: BinaryExpression[291,307] operator="|"
        left: TemplateLiteral[291,303]
          quasis[0]: TemplateElement[292,293] value={"raw":"y","cooked":"y"}
          quasis[1]: TemplateElement[302,302] value={"raw":"","cooked":""} tail
          expressions: UnaryExpression[295,301] prefix operator="!"
            argument: CallExpression[296,301]
              callee: Identifier[296,299] name="foo"
        right: Literal[306,307] value=1 raw="1"
      right: Literal[311,312] value=2 raw="2"
  body[10]: ExpressionStatement[314,338]
    expression: CallExpression[314,337]
      callee: MemberExpression[314,325]
        object: Identifier[314,321] name="console"
        property: Identifier[322,325] name="log"
      arguments: CallExpression[326,336]
        callee: MemberExpression[326,334]
          object: Identifier[326,329] name="log"
          property: Identifier[330,334] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var a = {};
a[Symbol.toPrimitive] =
  function() {
    log.push("a");
    return "a";
  };
var o =
  {
    valueOf: function() {
      log.push("valueOf");
      return 1;
    }
  };
function foo() {
  log.push("foo");
  return o;
}
`x${a}` + true;
false + `y${a}`;
`z${a}` - !0;
`x${!foo()}` | 1 | 2;
`y${!foo()}` | 1 | 2;
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var a={};a[Symbol.toPrimitive]=function(){log.push("a");return"a"};var o={valueOf:function(){log.push("valueOf");return 1}};function foo(){log.push("foo");return o}`x${a}`+true;false+`y${a}`;`z${a}`-!0;`x${!foo()}`|1|2;`y${!foo()}`|1|2;console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var a = {};
a[Symbol.toPrimitive] = function () {
	log.push("a");
	return "a";
};
var o = {
	valueOf: function () {
		log.push("valueOf");
		return 1;
	}
};
function foo() {
	log.push("foo");
	return o;
}
`x${a}` + true;
false + `y${a}`;
`z${a}` - !0;
(`x${!foo()}` | 1) | 2;
(`y${!foo()}` | 1) | 2;
console.log(log.join());

```
