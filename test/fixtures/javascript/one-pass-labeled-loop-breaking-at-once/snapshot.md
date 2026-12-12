## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] name[32,35] .[35,36] name[36,40] ([40,41] string[41,46|42,45]="bar" )[46,47] ;[47,48] return[50,56] name[57,60] .[60,61] name[61,67] </>/<=/>=[68,69] num[70,71] ;[71,72] }[73,74] function[75,83] name[84,87] ([87,88] )[88,89] {[90,91] name[93,94] :[94,95] for[96,99] ([100,101] ;[101,102] name[103,106] ([106,107] )[107,108] ;[108,109] )[110,111] break[112,117] name[118,119] ;[119,120] name[122,125] .[125,126] name[126,130] ([130,131] string[131,136|132,135]="for" )[136,137] ;[137,138] name[140,141] :[141,142] while[143,148] ([149,150] name[150,153] ([153,154] )[154,155] )[155,156] break[157,162] name[163,164] ;[164,165] name[167,170] .[170,171] name[171,175] ([175,176] string[176,183|177,182]="while" )[183,184] ;[184,185] }[186,187] name[188,191] ([191,192] )[192,193] ;[193,194] name[195,202] .[202,203] name[203,206] ([206,207] name[207,210] .[210,211] name[211,215] ([215,216] )[216,217] )[217,218] ;[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,74]
    id: Identifier[23,26] name="bar"
    body: BlockStatement[29,74]
      body[0]: ExpressionStatement[32,48]
        expression: CallExpression[32,47]
          callee: MemberExpression[32,40]
            object: Identifier[32,35] name="log"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,46] value="bar" raw="\"bar\""
      body[1]: ReturnStatement[50,72]
        argument: BinaryExpression[57,71] operator="<"
          left: MemberExpression[57,67]
            object: Identifier[57,60] name="log"
            property: Identifier[61,67] name="length"
          right: Literal[70,71] value=3 raw="3"
  body[2]: FunctionDeclaration[75,187]
    id: Identifier[84,87] name="run"
    body: BlockStatement[90,187]
      body[0]: LabeledStatement[93,120]
        label: Identifier[93,94] name="a"
        body: ForStatement[96,120]
          test: CallExpression[103,108]
            callee: Identifier[103,106] name="bar"
          body: BreakStatement[112,120]
            label: Identifier[118,119] name="a"
      body[1]: ExpressionStatement[122,138]
        expression: CallExpression[122,137]
          callee: MemberExpression[122,130]
            object: Identifier[122,125] name="log"
            property: Identifier[126,130] name="push"
          arguments: Literal[131,136] value="for" raw="\"for\""
      body[2]: LabeledStatement[140,165]
        label: Identifier[140,141] name="b"
        body: WhileStatement[143,165]
          test: CallExpression[150,155]
            callee: Identifier[150,153] name="bar"
          body: BreakStatement[157,165]
            label: Identifier[163,164] name="b"
      body[3]: ExpressionStatement[167,185]
        expression: CallExpression[167,184]
          callee: MemberExpression[167,175]
            object: Identifier[167,170] name="log"
            property: Identifier[171,175] name="push"
          arguments: Literal[176,183] value="while" raw="\"while\""
  body[3]: ExpressionStatement[188,194]
    expression: CallExpression[188,193]
      callee: Identifier[188,191] name="run"
  body[4]: ExpressionStatement[195,219]
    expression: CallExpression[195,218]
      callee: MemberExpression[195,206]
        object: Identifier[195,202] name="console"
        property: Identifier[203,206] name="log"
      arguments: CallExpression[207,217]
        callee: MemberExpression[207,215]
          object: Identifier[207,210] name="log"
          property: Identifier[211,215] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function bar() {
  log.push("bar");
  return log.length < 3;
}
function run() {
  a: for (;bar();) break a;
  log.push("for");
  b: while (bar()) break b;
  log.push("while");
}
run();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function bar(){log.push("bar");return log.length<3}function run(){a:for(;bar();)break a;log.push("for");b:while(bar())break b;log.push("while")}run();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function bar(){return log.push("bar"),log.length<3}function run(){bar(),log.push("for"),bar(),log.push("while")}run(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[];function bar(){return log.push("bar"),log.length<3}function run(){bar(),log.push("for"),bar(),log.push("while")}run(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function bar() {
	log.push("bar");
	return log.length < 3;
}
function run() {
	a: for (; bar(); ) break a;
	log.push("for");
	b: while (bar()) break b;
	log.push("while");
}
run();
console.log(log.join());

```
