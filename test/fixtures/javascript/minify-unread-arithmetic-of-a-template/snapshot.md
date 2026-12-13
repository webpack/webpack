## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[25,33] :[33,34] function[35,43] ([44,45] )[45,46] {[47,48] name[51,54] .[54,55] name[55,59] ([59,60] string[60,63|61,62]="a" )[63,64] ;[64,65] return[68,74] string[75,78|76,77]="a" ;[78,79] }[81,82] }[83,84] ;[84,85] `[86,87] template[87,88] ${[88,90] name[90,91] }[91,92] template[92,92] `[92,93] +/-[94,95] true[96,100] ;[100,101] false[102,107] +/-[108,109] `[110,111] template[111,112] ${[112,114] name[114,115] }[115,116] template[116,116] `[116,117] ;[117,118] `[119,120] template[120,121] ${[121,123] name[123,124] }[124,125] template[125,125] `[125,126] +/-[127,128] !/~[129,130] num[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,148] .[148,149] name[149,153] ([153,154] )[154,155] )[155,156] ;[156,157] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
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
  body[2]: ExpressionStatement[86,101]
    expression: BinaryExpression[86,100] operator="+"
      left: TemplateLiteral[86,93]
        quasis[0]: TemplateElement[87,88] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[92,92] value={"raw":"","cooked":""} tail
        expressions: Identifier[90,91] name="a"
      right: Literal[96,100] value=true raw="true"
  body[3]: ExpressionStatement[102,118]
    expression: BinaryExpression[102,117] operator="+"
      left: Literal[102,107] value=false raw="false"
      right: TemplateLiteral[110,117]
        quasis[0]: TemplateElement[111,112] value={"raw":"y","cooked":"y"}
        quasis[1]: TemplateElement[116,116] value={"raw":"","cooked":""} tail
        expressions: Identifier[114,115] name="a"
  body[4]: ExpressionStatement[119,132]
    expression: BinaryExpression[119,131] operator="-"
      left: TemplateLiteral[119,126]
        quasis[0]: TemplateElement[120,121] value={"raw":"z","cooked":"z"}
        quasis[1]: TemplateElement[125,125] value={"raw":"","cooked":""} tail
        expressions: Identifier[123,124] name="a"
      right: UnaryExpression[129,131] prefix operator="!"
        argument: Literal[130,131] value=0 raw="0"
  body[5]: ExpressionStatement[133,157]
    expression: CallExpression[133,156]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments: CallExpression[145,155]
        callee: MemberExpression[145,153]
          object: Identifier[145,148] name="log"
          property: Identifier[149,153] name="join"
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
`x${a}` + true;
false + `y${a}`;
`z${a}` - !0;
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var a={toString:function(){log.push("a");return"a"}};`x${a}`+true;false+`y${a}`;`z${a}`-!0;console.log(log.join());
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
`x${a}` + true;
false + `y${a}`;
`z${a}` - !0;
console.log(log.join());

```
