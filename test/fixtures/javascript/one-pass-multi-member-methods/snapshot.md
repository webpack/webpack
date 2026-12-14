## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[16,20] ([20,21] )[21,22] {[23,24] return[25,31] num[32,33] ;[33,34] }[35,36] ,[36,37] name[39,44] :[44,45] num[46,47] ,[47,48] name[50,54] ([54,55] )[55,56] {[57,58] return[59,65] string[66,71|67,70]="abc" ;[71,72] }[73,74] ,[74,75] name[77,84] ([84,85] )[85,86] {[87,88] return[89,95] this[96,100] .[100,101] name[101,106] ;[106,107] }[108,109] }[110,111] ;[111,112] name[113,120] .[120,121] name[121,124] ([124,125] name[125,131] .[131,132] name[132,136] ([136,137] )[137,138] ,[138,139] name[140,146] .[146,147] name[147,151] ([151,152] )[152,153] ,[153,154] name[155,161] .[161,162] name[162,169] ([169,170] )[170,171] )[171,172] ;[172,173] var[174,177] name[178,185] =[186,187] {[188,189] name[190,194] ([194,195] )[195,196] {[197,198] return[199,205] num[206,207] ;[207,208] }[209,210] }[211,212] ;[212,213] name[214,221] .[221,222] name[222,225] ([225,226] name[226,233] .[233,234] name[234,238] ([238,239] )[239,240] )[240,241] ;[241,242] var[243,246] name[247,252] =[253,254] {[255,256] name[257,266] ([266,267] )[267,268] {[269,270] return[271,277] num[278,279] ;[279,280] }[281,282] }[283,284] ;[284,285] name[286,293] .[293,294] name[294,297] ([297,298] name[298,303] .[303,304] name[304,313] ([313,314] )[314,315] )[315,316] ;[316,317] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body[0]: VariableDeclaration[0,112] kind="var"
    declarations: VariableDeclarator[4,111]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,111]
        properties[0]: Property[16,36] method kind="init"
          key: Identifier[16,20] name="read"
          value: FunctionExpression[20,36]
            body: BlockStatement[23,36]
              body: ReturnStatement[25,34]
                argument: Literal[32,33] value=4 raw="4"
        properties[1]: Property[39,47] kind="init"
          key: Identifier[39,44] name="value"
          value: Literal[46,47] value=3 raw="3"
        properties[2]: Property[50,74] method kind="init"
          key: Identifier[50,54] name="text"
          value: FunctionExpression[54,74]
            body: BlockStatement[57,74]
              body: ReturnStatement[59,72]
                argument: Literal[66,71] value="abc" raw="\"abc\""
        properties[3]: Property[77,109] method kind="init"
          key: Identifier[77,84] name="context"
          value: FunctionExpression[84,109]
            body: BlockStatement[87,109]
              body: ReturnStatement[89,107]
                argument: MemberExpression[96,106]
                  object: ThisExpression[96,100]
                  property: Identifier[101,106] name="value"
  body[1]: ExpressionStatement[113,173]
    expression: CallExpression[113,172]
      callee: MemberExpression[113,124]
        object: Identifier[113,120] name="console"
        property: Identifier[121,124] name="log"
      arguments[0]: CallExpression[125,138]
        callee: MemberExpression[125,136]
          object: Identifier[125,131] name="object"
          property: Identifier[132,136] name="read"
      arguments[1]: CallExpression[140,153]
        callee: MemberExpression[140,151]
          object: Identifier[140,146] name="object"
          property: Identifier[147,151] name="text"
      arguments[2]: CallExpression[155,171]
        callee: MemberExpression[155,169]
          object: Identifier[155,161] name="object"
          property: Identifier[162,169] name="context"
  body[2]: VariableDeclaration[174,213] kind="var"
    declarations: VariableDeclarator[178,212]
      id: Identifier[178,185] name="wrapper"
      init: ObjectExpression[188,212]
        properties: Property[190,210] method kind="init"
          key: Identifier[190,194] name="read"
          value: FunctionExpression[194,210]
            body: BlockStatement[197,210]
              body: ReturnStatement[199,208]
                argument: Literal[206,207] value=1 raw="1"
  body[3]: ExpressionStatement[214,242]
    expression: CallExpression[214,241]
      callee: MemberExpression[214,225]
        object: Identifier[214,221] name="console"
        property: Identifier[222,225] name="log"
      arguments: CallExpression[226,240]
        callee: MemberExpression[226,238]
          object: Identifier[226,233] name="wrapper"
          property: Identifier[234,238] name="read"
  body[4]: VariableDeclaration[243,285] kind="var"
    declarations: VariableDeclarator[247,284]
      id: Identifier[247,252] name="proto"
      init: ObjectExpression[255,284]
        properties: Property[257,282] method kind="init"
          key: Identifier[257,266] name="__proto__"
          value: FunctionExpression[266,282]
            body: BlockStatement[269,282]
              body: ReturnStatement[271,280]
                argument: Literal[278,279] value=2 raw="2"
  body[5]: ExpressionStatement[286,317]
    expression: CallExpression[286,316]
      callee: MemberExpression[286,297]
        object: Identifier[286,293] name="console"
        property: Identifier[294,297] name="log"
      arguments: CallExpression[298,315]
        callee: MemberExpression[298,313]
          object: Identifier[298,303] name="proto"
          property: Identifier[304,313] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
var object =
  {
    read() {
      return 4;
    },
    value: 3,
    text() {
      return "abc";
    },
    context() {
      return this.value;
    }
  };
console.log(object.read(), object.text(), object.context());
var wrapper =
  {
    read() {
      return 1;
    }
  };
console.log(wrapper.read());
var proto =
  {
    __proto__() {
      return 2;
    }
  };
console.log(proto.__proto__());
```

## prints {"mode":"minify"}: code

```
var object={read(){return 4},value:3,text(){return"abc"},context(){return this.value}};console.log(object.read(),object.text(),object.context());var wrapper={read(){return 1}};console.log(wrapper.read());var proto={__proto__(){return 2}};console.log(proto.__proto__());
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":false}: code

```
var object={read(){return 4},value:3,text(){return`abc`},context(){return this.value}};console.log(object.read(),object.text(),object.context());var wrapper={read(){return 1}};console.log(wrapper.read());var proto={__proto__(){return 2}};console.log(proto.__proto__());
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":true}: code

```
var object={read(){return 4},value:3,text(){return`abc`},context(){return this.value}};console.log(object.read(),object.text(),object.context());var wrapper={read(){return 1}};console.log(wrapper.read());var proto={__proto__(){return 2}};console.log(proto.__proto__());
```

## prints {"mode":"copy"}: code

```
var object = {
	read() { return 4; },
	value: 3,
	text() { return "abc"; },
	context() { return this.value; }
};
console.log(object.read(), object.text(), object.context());
var wrapper = { read() { return 1; } };
console.log(wrapper.read());
var proto = { __proto__() { return 2; } };
console.log(proto.__proto__());

```
