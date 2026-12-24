## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] name[30,34] )[34,35] {[36,37] name[39,44] .[44,45] name[45,49] ([49,50] name[50,54] )[54,55] ;[55,56] return[58,64] name[65,69] ;[69,70] }[71,72] function[73,81] name[82,86] ([86,87] name[87,91] )[91,92] {[93,94] return[96,102] {[103,104] name[105,109] :[109,110] name[111,115] }[116,117] ;[117,118] }[119,120] ([121,122] function[122,130] ([131,132] )[132,133] {[134,135] const[137,142] name[143,148] =[149,150] name[151,155] ([155,156] string[156,163|157,162]="first" )[163,164] ;[164,165] const[167,172] name[173,179] =[180,181] comment[182,195|184,193|182,184]/* name[196,200] ([200,201] string[201,209|202,208]="unread" )[209,210] ;[210,211] name[213,220] .[220,221] name[221,224] ([224,225] name[225,230] )[230,231] ;[231,232] }[233,234] )[234,235] ([235,236] )[236,237] ;[237,238] ([239,240] function[240,248] ([249,250] )[250,251] {[252,253] const[255,260] name[261,267] =[268,269] name[270,274] ([274,275] string[275,283|276,282]="second" )[283,284] ;[284,285] const[287,292] name[293,299] =[300,301] [[302,303] num[303,304] ,[304,305] num[306,307] ][307,308] ;[308,309] name[311,318] .[318,319] name[319,322] ([322,323] name[323,329] )[329,330] ;[330,331] }[332,333] )[333,334] ([334,335] )[335,336] ;[336,337] ([338,339] function[339,347] ([348,349] )[349,350] {[351,352] const[354,359] name[360,365] =[366,367] name[368,372] ([372,373] string[373,380|374,379]="third" )[380,381] ;[381,382] const[384,389] name[390,394] =[395,396] name[397,401] ([401,402] string[402,408|403,407]="kept" )[408,409] ;[409,410] name[412,419] .[419,420] name[420,423] ([423,424] name[424,429] )[429,430] ;[430,431] }[432,433] )[433,434] ([434,435] )[435,436] ;[436,437] name[438,445] .[445,446] name[446,449] ([449,450] name[450,455] .[455,456] name[456,460] ([460,461] )[461,462] )[462,463] ;[463,464] end=465
```

## parses: tree

```
Program[0,465] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="calls"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,72]
    id: Identifier[25,29] name="make"
    params: Identifier[30,34] name="name"
    body: BlockStatement[36,72]
      body[0]: ExpressionStatement[39,56]
        expression: CallExpression[39,55]
          callee: MemberExpression[39,49]
            object: Identifier[39,44] name="calls"
            property: Identifier[45,49] name="push"
          arguments: Identifier[50,54] name="name"
      body[1]: ReturnStatement[58,70]
        argument: Identifier[65,69] name="name"
  body[2]: FunctionDeclaration[73,120]
    id: Identifier[82,86] name="wrap"
    params: Identifier[87,91] name="name"
    body: BlockStatement[93,120]
      body: ReturnStatement[96,118]
        argument: ObjectExpression[103,117]
          properties: Property[105,115] kind="init"
            key: Identifier[105,109] name="name"
            value: Identifier[111,115] name="name"
  body[3]: ExpressionStatement[121,238]
    expression: CallExpression[121,237]
      callee: FunctionExpression[122,234]
        body: BlockStatement[134,234]
          body[0]: VariableDeclaration[137,165] kind="const"
            declarations: VariableDeclarator[143,164]
              id: Identifier[143,148] name="first"
              init: CallExpression[151,164]
                callee: Identifier[151,155] name="make"
                arguments: Literal[156,163] value="first" raw="\"first\""
          body[1]: VariableDeclaration[167,211] kind="const"
            declarations: VariableDeclarator[173,210]
              id: Identifier[173,179] name="unread"
              init: CallExpression[196,210]
                callee: Identifier[196,200] name="wrap"
                arguments: Literal[201,209] value="unread" raw="\"unread\""
          body[2]: ExpressionStatement[213,232]
            expression: CallExpression[213,231]
              callee: MemberExpression[213,224]
                object: Identifier[213,220] name="console"
                property: Identifier[221,224] name="log"
              arguments: Identifier[225,230] name="first"
  body[4]: ExpressionStatement[239,337]
    expression: CallExpression[239,336]
      callee: FunctionExpression[240,333]
        body: BlockStatement[252,333]
          body[0]: VariableDeclaration[255,285] kind="const"
            declarations: VariableDeclarator[261,284]
              id: Identifier[261,267] name="second"
              init: CallExpression[270,284]
                callee: Identifier[270,274] name="make"
                arguments: Literal[275,283] value="second" raw="\"second\""
          body[1]: VariableDeclaration[287,309] kind="const"
            declarations: VariableDeclarator[293,308]
              id: Identifier[293,299] name="unread"
              init: ArrayExpression[302,308]
                elements[0]: Literal[303,304] value=1 raw="1"
                elements[1]: Literal[306,307] value=2 raw="2"
          body[2]: ExpressionStatement[311,331]
            expression: CallExpression[311,330]
              callee: MemberExpression[311,322]
                object: Identifier[311,318] name="console"
                property: Identifier[319,322] name="log"
              arguments: Identifier[323,329] name="second"
  body[5]: ExpressionStatement[338,437]
    expression: CallExpression[338,436]
      callee: FunctionExpression[339,433]
        body: BlockStatement[351,433]
          body[0]: VariableDeclaration[354,382] kind="const"
            declarations: VariableDeclarator[360,381]
              id: Identifier[360,365] name="third"
              init: CallExpression[368,381]
                callee: Identifier[368,372] name="make"
                arguments: Literal[373,380] value="third" raw="\"third\""
          body[1]: VariableDeclaration[384,410] kind="const"
            declarations: VariableDeclarator[390,409]
              id: Identifier[390,394] name="kept"
              init: CallExpression[397,409]
                callee: Identifier[397,401] name="make"
                arguments: Literal[402,408] value="kept" raw="\"kept\""
          body[2]: ExpressionStatement[412,431]
            expression: CallExpression[412,430]
              callee: MemberExpression[412,423]
                object: Identifier[412,419] name="console"
                property: Identifier[420,423] name="log"
              arguments: Identifier[424,429] name="third"
  body[6]: ExpressionStatement[438,464]
    expression: CallExpression[438,463]
      callee: MemberExpression[438,449]
        object: Identifier[438,445] name="console"
        property: Identifier[446,449] name="log"
      arguments: CallExpression[450,462]
        callee: MemberExpression[450,460]
          object: Identifier[450,455] name="calls"
          property: Identifier[456,460] name="join"
```

## prints {"mode":"beautify"}: code

```
var calls = [];
function make(name) {
  calls.push(name);
  return name;
}
function wrap(name) {
  return { name: name };
}
(
  function () {
    const first = make("first");
    const unread = wrap("unread");
    console.log(first);
  }
)();
(
  function () {
    const second = make("second");
    const unread = [1, 2];
    console.log(second);
  }
)();
(
  function () {
    const third = make("third");
    const kept = make("kept");
    console.log(third);
  }
)();
console.log(calls.join());
```

## prints {"mode":"minify"}: code

```
var calls=[];function make(name){calls.push(name);return name}function wrap(name){return{name:name}}(function(){const first=make("first");const unread=wrap("unread");console.log(first)})();(function(){const second=make("second");const unread=[1,2];console.log(second)})();(function(){const third=make("third");const kept=make("kept");console.log(third)})();console.log(calls.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=[];function make(name){return calls.push(name),name}function wrap(name){return{name:name}}console.log(make("first")),console.log(make("second"));{let third=make("third");make("kept"),console.log(third)}console.log(calls.join());
```

## prints {"mode":"copy"}: code

```
var calls = [];
function make(name) {
	calls.push(name);
	return name;
}
function wrap(name) {
	return { name: name };
}
(function () {
	const first = make("first");
	const unread = /*#__PURE__*/ wrap("unread");
	console.log(first);
})();
(function () {
	const second = make("second");
	const unread = [1, 2];
	console.log(second);
})();
(function () {
	const third = make("third");
	const kept = make("kept");
	console.log(third);
})();
console.log(calls.join());

```
