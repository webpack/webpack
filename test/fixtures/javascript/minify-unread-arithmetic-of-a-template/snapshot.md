## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[25,33] :[33,34] function[35,43] ([44,45] )[45,46] {[47,48] name[51,54] .[54,55] name[55,59] ([59,60] string[60,63|61,62]="a" )[63,64] ;[64,65] return[68,74] string[75,78|76,77]="a" ;[78,79] }[81,82] }[83,84] ;[84,85] var[86,89] name[90,91] =[92,93] {[94,95] name[97,104] :[104,105] function[106,114] ([115,116] )[116,117] {[118,119] name[122,125] .[125,126] name[126,130] ([130,131] string[131,140|132,139]="valueOf" )[140,141] ;[141,142] return[145,151] num[152,153] ;[153,154] }[156,157] }[158,159] ;[159,160] function[161,169] name[170,173] ([173,174] )[174,175] {[176,177] name[179,182] .[182,183] name[183,187] ([187,188] string[188,193|189,192]="foo" )[193,194] ;[194,195] return[197,203] name[204,205] ;[205,206] }[207,208] `[209,210] template[210,211] ${[211,213] name[213,214] }[214,215] template[215,215] `[215,216] +/-[217,218] true[219,223] ;[223,224] false[225,230] +/-[231,232] `[233,234] template[234,235] ${[235,237] name[237,238] }[238,239] template[239,239] `[239,240] ;[240,241] `[242,243] template[243,244] ${[244,246] name[246,247] }[247,248] template[248,248] `[248,249] +/-[250,251] !/~[252,253] num[253,254] ;[254,255] ([256,257] `[257,258] template[258,259] ${[259,261] !/~[261,262] name[262,265] ([265,266] )[266,267] }[267,268] template[268,268] `[268,269] |[270,271] num[272,273] )[273,274] |[275,276] num[277,278] ;[278,279] ([280,281] `[281,282] template[282,283] ${[283,285] !/~[285,286] name[286,289] ([289,290] )[290,291] }[291,292] template[292,292] `[292,293] |[294,295] num[296,297] )[297,298] |[299,300] num[301,302] ;[302,303] name[304,311] .[311,312] name[312,315] ([315,316] name[316,319] .[319,320] name[320,324] ([324,325] )[325,326] )[326,327] ;[327,328] end=329
```

## parses: tree

```
Program[0,329] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,85] kind="var"
    declarations: VariableDeclarator[18,84]
      id: Identifier[18,19] name="a"
      init: ObjectExpression[22,84]
        properties: Property[25,82] kind="init"
          key: Identifier[25,33] name="toString"
          value: FunctionExpression[35,82]
            body: BlockStatement[47,82]
              body[0]: ExpressionStatement[51,65]
                expression: CallExpression[51,64]
                  callee: MemberExpression[51,59]
                    object: Identifier[51,54] name="log"
                    property: Identifier[55,59] name="push"
                  arguments: Literal[60,63] value="a" raw="\"a\""
              body[1]: ReturnStatement[68,79]
                argument: Literal[75,78] value="a" raw="\"a\""
  body[2]: VariableDeclaration[86,160] kind="var"
    declarations: VariableDeclarator[90,159]
      id: Identifier[90,91] name="o"
      init: ObjectExpression[94,159]
        properties: Property[97,157] kind="init"
          key: Identifier[97,104] name="valueOf"
          value: FunctionExpression[106,157]
            body: BlockStatement[118,157]
              body[0]: ExpressionStatement[122,142]
                expression: CallExpression[122,141]
                  callee: MemberExpression[122,130]
                    object: Identifier[122,125] name="log"
                    property: Identifier[126,130] name="push"
                  arguments: Literal[131,140] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[145,154]
                argument: Literal[152,153] value=1 raw="1"
  body[3]: FunctionDeclaration[161,208]
    id: Identifier[170,173] name="foo"
    body: BlockStatement[176,208]
      body[0]: ExpressionStatement[179,195]
        expression: CallExpression[179,194]
          callee: MemberExpression[179,187]
            object: Identifier[179,182] name="log"
            property: Identifier[183,187] name="push"
          arguments: Literal[188,193] value="foo" raw="\"foo\""
      body[1]: ReturnStatement[197,206]
        argument: Identifier[204,205] name="o"
  body[4]: ExpressionStatement[209,224]
    expression: BinaryExpression[209,223] operator="+"
      left: TemplateLiteral[209,216]
        quasis[0]: TemplateElement[210,211] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[215,215] value={"raw":"","cooked":""} tail
        expressions: Identifier[213,214] name="a"
      right: Literal[219,223] value=true raw="true"
  body[5]: ExpressionStatement[225,241]
    expression: BinaryExpression[225,240] operator="+"
      left: Literal[225,230] value=false raw="false"
      right: TemplateLiteral[233,240]
        quasis[0]: TemplateElement[234,235] value={"raw":"y","cooked":"y"}
        quasis[1]: TemplateElement[239,239] value={"raw":"","cooked":""} tail
        expressions: Identifier[237,238] name="a"
  body[6]: ExpressionStatement[242,255]
    expression: BinaryExpression[242,254] operator="-"
      left: TemplateLiteral[242,249]
        quasis[0]: TemplateElement[243,244] value={"raw":"z","cooked":"z"}
        quasis[1]: TemplateElement[248,248] value={"raw":"","cooked":""} tail
        expressions: Identifier[246,247] name="a"
      right: UnaryExpression[252,254] prefix operator="!"
        argument: Literal[253,254] value=0 raw="0"
  body[7]: ExpressionStatement[256,279]
    expression: BinaryExpression[256,278] operator="|"
      left: BinaryExpression[257,273] operator="|"
        left: TemplateLiteral[257,269]
          quasis[0]: TemplateElement[258,259] value={"raw":"x","cooked":"x"}
          quasis[1]: TemplateElement[268,268] value={"raw":"","cooked":""} tail
          expressions: UnaryExpression[261,267] prefix operator="!"
            argument: CallExpression[262,267]
              callee: Identifier[262,265] name="foo"
        right: Literal[272,273] value=1 raw="1"
      right: Literal[277,278] value=2 raw="2"
  body[8]: ExpressionStatement[280,303]
    expression: BinaryExpression[280,302] operator="|"
      left: BinaryExpression[281,297] operator="|"
        left: TemplateLiteral[281,293]
          quasis[0]: TemplateElement[282,283] value={"raw":"y","cooked":"y"}
          quasis[1]: TemplateElement[292,292] value={"raw":"","cooked":""} tail
          expressions: UnaryExpression[285,291] prefix operator="!"
            argument: CallExpression[286,291]
              callee: Identifier[286,289] name="foo"
        right: Literal[296,297] value=1 raw="1"
      right: Literal[301,302] value=2 raw="2"
  body[9]: ExpressionStatement[304,328]
    expression: CallExpression[304,327]
      callee: MemberExpression[304,315]
        object: Identifier[304,311] name="console"
        property: Identifier[312,315] name="log"
      arguments: CallExpression[316,326]
        callee: MemberExpression[316,324]
          object: Identifier[316,319] name="log"
          property: Identifier[320,324] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var a =
  {
    toString: function() {
      log.push("a");
      return "a";
    }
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
var log=[];var a={toString:function(){log.push("a");return"a"}};var o={valueOf:function(){log.push("valueOf");return 1}};function foo(){log.push("foo");return o}`x${a}`+true;false+`y${a}`;`z${a}`-!0;`x${!foo()}`|1|2;`y${!foo()}`|1|2;console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var a = {
	toString: function () {
		log.push("a");
		return "a";
	}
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
