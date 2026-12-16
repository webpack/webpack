## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] name[14,20] .[20,21] name[21,35] ([35,36] name[36,44] .[44,45] name[45,54] ,[54,55] string[56,59|57,58]="x" ,[59,60] {[61,62] name[64,76] :[76,77] true[78,82] ,[82,83] name[85,88] :[88,89] function[90,98] ([99,100] )[100,101] {[102,103] name[106,110] ++/--[110,112] ;[112,113] return[116,122] num[123,124] ;[124,125] }[127,128] }[129,130] )[130,131] ;[131,132] function[133,141] name[142,150] ([150,151] )[151,152] {[153,154] }[154,155] name[156,164] .[164,165] name[165,166] ;[166,167] class[168,173] name[174,179] {[180,181] }[181,182] name[183,188] .[188,189] name[189,190] ;[190,191] const[192,197] name[198,203] =[204,205] ([206,207] )[207,208] =>[209,211] num[212,213] ;[213,214] name[215,220] .[220,221] name[221,222] ;[222,223] var[224,227] name[228,238] =[239,240] function[241,249] ([250,251] )[251,252] {[253,254] }[254,255] ;[255,256] name[257,267] .[267,268] name[268,269] ;[269,270] var[271,274] name[275,281] =[282,283] {[284,285] }[285,286] ;[286,287] name[288,294] .[294,295] name[295,296] ;[296,297] name[298,305] .[305,306] name[306,309] ([309,310] name[310,314] )[314,315] ;[315,316] delete[317,323] name[324,332] .[332,333] name[333,342] .[342,343] name[343,344] ;[344,345] end=346
```

## parses: tree

```
Program[0,346] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="hits"
      init: Literal[11,12] value=0 raw="0"
  body[1]: ExpressionStatement[14,132]
    expression: CallExpression[14,131]
      callee: MemberExpression[14,35]
        object: Identifier[14,20] name="Object"
        property: Identifier[21,35] name="defineProperty"
      arguments[0]: MemberExpression[36,54]
        object: Identifier[36,44] name="Function"
        property: Identifier[45,54] name="prototype"
      arguments[1]: Literal[56,59] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[61,130]
        properties[0]: Property[64,82] kind="init"
          key: Identifier[64,76] name="configurable"
          value: Literal[78,82] value=true raw="true"
        properties[1]: Property[85,128] kind="init"
          key: Identifier[85,88] name="get"
          value: FunctionExpression[90,128]
            body: BlockStatement[102,128]
              body[0]: ExpressionStatement[106,113]
                expression: UpdateExpression[106,112] operator="++"
                  argument: Identifier[106,110] name="hits"
              body[1]: ReturnStatement[116,125]
                argument: Literal[123,124] value=1 raw="1"
  body[2]: FunctionDeclaration[133,155]
    id: Identifier[142,150] name="declared"
    body: BlockStatement[153,155]
  body[3]: ExpressionStatement[156,167]
    expression: MemberExpression[156,166]
      object: Identifier[156,164] name="declared"
      property: Identifier[165,166] name="x"
  body[4]: ClassDeclaration[168,182]
    id: Identifier[174,179] name="Plain"
    body: ClassBody[180,182]
  body[5]: ExpressionStatement[183,191]
    expression: MemberExpression[183,190]
      object: Identifier[183,188] name="Plain"
      property: Identifier[189,190] name="x"
  body[6]: VariableDeclaration[192,214] kind="const"
    declarations: VariableDeclarator[198,213]
      id: Identifier[198,203] name="arrow"
      init: ArrowFunctionExpression[206,213] expression
        body: Literal[212,213] value=1 raw="1"
  body[7]: ExpressionStatement[215,223]
    expression: MemberExpression[215,222]
      object: Identifier[215,220] name="arrow"
      property: Identifier[221,222] name="x"
  body[8]: VariableDeclaration[224,256] kind="var"
    declarations: VariableDeclarator[228,255]
      id: Identifier[228,238] name="expression"
      init: FunctionExpression[241,255]
        body: BlockStatement[253,255]
  body[9]: ExpressionStatement[257,270]
    expression: MemberExpression[257,269]
      object: Identifier[257,267] name="expression"
      property: Identifier[268,269] name="x"
  body[10]: VariableDeclaration[271,287] kind="var"
    declarations: VariableDeclarator[275,286]
      id: Identifier[275,281] name="object"
      init: ObjectExpression[284,286]
  body[11]: ExpressionStatement[288,297]
    expression: MemberExpression[288,296]
      object: Identifier[288,294] name="object"
      property: Identifier[295,296] name="x"
  body[12]: ExpressionStatement[298,316]
    expression: CallExpression[298,315]
      callee: MemberExpression[298,309]
        object: Identifier[298,305] name="console"
        property: Identifier[306,309] name="log"
      arguments: Identifier[310,314] name="hits"
  body[13]: ExpressionStatement[317,345]
    expression: UnaryExpression[317,344] prefix operator="delete"
      argument: MemberExpression[324,344]
        object: MemberExpression[324,342]
          object: Identifier[324,332] name="Function"
          property: Identifier[333,342] name="prototype"
        property: Identifier[343,344] name="x"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
Object.defineProperty(
  Function.prototype,
  "x",
  {
    configurable: true,
    get: function () {
      hits++;
      return 1;
    },
  }
);
function declared() {}
declared.x;
class Plain {}
Plain.x;
const arrow = () => 1;
arrow.x;
var expression = function () {};
expression.x;
var object = {};
object.x;
console.log(hits);
delete Function.prototype.x;
```

## prints {"mode":"minify"}: code

```
var hits=0;Object.defineProperty(Function.prototype,"x",{configurable:true,get:function(){hits++;return 1}});function declared(){}declared.x;class Plain{}Plain.x;const arrow=()=>1;arrow.x;var expression=function(){};expression.x;var object={};object.x;console.log(hits);delete Function.prototype.x;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var hits=0;Object.defineProperty(Function.prototype,"x",{configurable:!0,get:function(){return hits++,1}}),function(){}.x,class{}.x;(()=>1).x;(function(){}).x;console.log(hits),delete Function.prototype.x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hits=0;Object.defineProperty(Function.prototype,"x",{configurable:!0,get:function(){return hits++,1}});function declared(){}declared.x;class Plain{}Plain.x;const arrow=()=>1;arrow.x;var expression=function(){};expression.x;var object={};object.x,console.log(hits),delete Function.prototype.x;
```

## prints {"mode":"copy"}: code

```
var hits = 0;
Object.defineProperty(Function.prototype, "x", {
	configurable: true,
	get: function () {
		hits++;
		return 1;
	}
});
function declared() {}
declared.x;
class Plain {}
Plain.x;
const arrow = () => 1;
arrow.x;
var expression = function () {};
expression.x;
var object = {};
object.x;
console.log(hits);
delete Function.prototype.x;

```
