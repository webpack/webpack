## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] num[14,15] ,[15,16] num[17,18] ,[18,19] num[20,21] ][21,22] ;[22,23] var[24,27] name[28,34] =[35,36] [[37,38] num[38,39] ,[39,40] num[41,42] ,[42,43] ...[44,47] name[47,53] ,[53,54] num[55,56] ][56,57] ;[57,58] var[59,62] name[63,67] =[68,69] [[70,71] num[71,72] ,[72,73] num[74,75] ][75,76] ;[76,77] [[78,79] ...[79,82] name[82,86] ][86,87] ;[87,88] var[89,92] name[93,99] =[100,101] {[102,103] name[104,105] :[105,106] num[107,108] }[109,110] ;[110,111] ([112,113] {[113,114] ...[115,118] name[118,124] }[125,126] )[126,127] ;[127,128] try[129,132] {[133,134] name[136,141] ([141,142] )[142,143] ;[143,144] }[145,146] catch[147,152] ([153,154] name[154,155] )[155,156] {[157,158] name[160,167] .[167,168] name[168,171] ([171,172] string[172,179|173,178]="unset" )[179,180] ;[180,181] }[182,183] var[184,187] name[188,193] =[194,195] [[196,197] num[197,198] ][198,199] ;[199,200] function[201,209] name[210,215] ([215,216] )[216,217] {[218,219] [[221,222] ...[222,225] name[225,230] ][230,231] ;[231,232] }[233,234] var[235,238] name[239,245] =[246,247] {[248,249] name[251,254] name[255,256] ([256,257] )[257,258] {[259,260] name[263,270] .[270,271] name[271,274] ([274,275] string[275,283|276,282]="getter" )[283,284] ;[284,285] return[288,294] num[295,296] ;[296,297] }[299,300] }[301,302] ;[302,303] ([304,305] {[305,306] ...[307,310] name[310,316] }[317,318] )[318,319] ;[319,320] name[321,328] .[328,329] name[329,332] ([332,333] string[333,339|334,338]="done" )[339,340] ;[340,341] end=342
```

## parses: tree

```
Program[0,342] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,10] name="values"
      init: ArrayExpression[13,22]
        elements[0]: Literal[14,15] value=4 raw="4"
        elements[1]: Literal[17,18] value=5 raw="5"
        elements[2]: Literal[20,21] value=6 raw="6"
  body[1]: VariableDeclaration[24,58] kind="var"
    declarations: VariableDeclarator[28,57]
      id: Identifier[28,34] name="unused"
      init: ArrayExpression[37,57]
        elements[0]: Literal[38,39] value=1 raw="1"
        elements[1]: Literal[41,42] value=2 raw="2"
        elements[2]: SpreadElement[44,53]
          argument: Identifier[47,53] name="values"
        elements[3]: Literal[55,56] value=7 raw="7"
  body[2]: VariableDeclaration[59,77] kind="var"
    declarations: VariableDeclarator[63,76]
      id: Identifier[63,67] name="once"
      init: ArrayExpression[70,76]
        elements[0]: Literal[71,72] value=1 raw="1"
        elements[1]: Literal[74,75] value=2 raw="2"
  body[3]: ExpressionStatement[78,88]
    expression: ArrayExpression[78,87]
      elements: SpreadElement[79,86]
        argument: Identifier[82,86] name="once"
  body[4]: VariableDeclaration[89,111] kind="var"
    declarations: VariableDeclarator[93,110]
      id: Identifier[93,99] name="object"
      init: ObjectExpression[102,110]
        properties: Property[104,108] kind="init"
          key: Identifier[104,105] name="a"
          value: Literal[107,108] value=1 raw="1"
  body[5]: ExpressionStatement[112,128]
    expression: ObjectExpression[113,126]
      properties: SpreadElement[115,124]
        argument: Identifier[118,124] name="object"
  body[6]: TryStatement[129,183]
    block: BlockStatement[133,146]
      body: ExpressionStatement[136,144]
        expression: CallExpression[136,143]
          callee: Identifier[136,141] name="early"
    handler: CatchClause[147,183]
      param: Identifier[154,155] name="e"
      body: BlockStatement[157,183]
        body: ExpressionStatement[160,181]
          expression: CallExpression[160,180]
            callee: MemberExpression[160,171]
              object: Identifier[160,167] name="console"
              property: Identifier[168,171] name="log"
            arguments: Literal[172,179] value="unset" raw="\"unset\""
  body[7]: VariableDeclaration[184,200] kind="var"
    declarations: VariableDeclarator[188,199]
      id: Identifier[188,193] name="later"
      init: ArrayExpression[196,199]
        elements: Literal[197,198] value=1 raw="1"
  body[8]: FunctionDeclaration[201,234]
    id: Identifier[210,215] name="early"
    body: BlockStatement[218,234]
      body: ExpressionStatement[221,232]
        expression: ArrayExpression[221,231]
          elements: SpreadElement[222,230]
            argument: Identifier[225,230] name="later"
  body[9]: VariableDeclaration[235,303] kind="var"
    declarations: VariableDeclarator[239,302]
      id: Identifier[239,245] name="getter"
      init: ObjectExpression[248,302]
        properties: Property[251,300] kind="get"
          key: Identifier[255,256] name="a"
          value: FunctionExpression[256,300]
            body: BlockStatement[259,300]
              body[0]: ExpressionStatement[263,285]
                expression: CallExpression[263,284]
                  callee: MemberExpression[263,274]
                    object: Identifier[263,270] name="console"
                    property: Identifier[271,274] name="log"
                  arguments: Literal[275,283] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[288,297]
                argument: Literal[295,296] value=1 raw="1"
  body[10]: ExpressionStatement[304,320]
    expression: ObjectExpression[305,318]
      properties: SpreadElement[307,316]
        argument: Identifier[310,316] name="getter"
  body[11]: ExpressionStatement[321,341]
    expression: CallExpression[321,340]
      callee: MemberExpression[321,332]
        object: Identifier[321,328] name="console"
        property: Identifier[329,332] name="log"
      arguments: Literal[333,339] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
var values = [4, 5, 6];
var unused = [1, 2, ...values, 7];
var once = [1, 2];
[...once];
var object = { a: 1 };
({ ...object });
try {
  early();
} catch (e) {
  console.log("unset");
}
var later = [1];
function early() {
  [...later];
}
var getter = {
  get a() {
    console.log("getter");
    return 1;
  },
};
({ ...getter });
console.log("done");
```

## prints {"mode":"minify"}: code

```
var values=[4,5,6];var unused=[1,2,...values,7];var once=[1,2];[...once];var object={a:1};({...object});try{early()}catch(e){console.log("unset")}var later=[1];function early(){[...later]}var getter={get a(){console.log("getter");return 1}};({...getter});console.log("done");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
try{[...later]}catch(e){console.log("unset")}var later=[1];({...{get a(){return console.log("getter"),1}}}),console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var values=[4,5,6],unused=[1,2,...values,7],once=[1,2];[...once];var object={a:1};({...object});try{early()}catch(e){console.log("unset")}var later=[1];function early(){[...later]}var getter={get a(){return console.log("getter"),1}};({...getter}),console.log("done");
```

## prints {"mode":"copy"}: code

```
var values = [4, 5, 6];
var unused = [1, 2, ...values, 7];
var once = [1, 2];
[...once];
var object = { a: 1 };
({ ...object });
try {
	early();
} catch (e) {
	console.log("unset");
}
var later = [1];
function early() {
	[...later];
}
var getter = {
	get a() {
		console.log("getter");
		return 1;
	}
};
({ ...getter });
console.log("done");

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false}: code

```
try{[...later]}catch(e){console.log("unset")}var later=[1];({...{get a(){return console.log("getter"),1}}}),console.log("done");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
try{[...e]}catch(e){console.log("unset")}var e=[1];({...{get a(){return console.log("getter"),1}}}),console.log("done");
```
