## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] return[23,29] {[30,31] [[32,33] name[33,39] .[39,40] name[40,47] ][47,48] ([48,49] )[49,50] {[51,52] name[53,60] .[60,61] name[61,64] ([64,65] string[65,72|66,71]="close" ,[72,73] name[74,78] )[78,79] ;[79,80] }[81,82] }[83,84] ;[84,85] }[86,87] {[88,89] name[91,96] name[97,102] =[103,104] name[105,109] ([109,110] string[110,113|111,112]="a" )[113,114] ;[114,115] name[117,122] name[123,129] =[130,131] name[132,136] ([136,137] string[137,140|138,139]="b" )[140,141] ;[141,142] name[144,149] name[150,154] =[155,156] null[157,161] ;[161,162] name[164,171] .[171,172] name[172,175] ([175,176] name[176,181] ,[181,182] name[183,189] ,[189,190] name[191,195] )[195,196] ;[196,197] }[198,199] name[200,205] function[206,214] name[215,218] ([218,219] )[219,220] {[221,222] name[224,229] name[230,235] name[236,239] =[240,241] name[242,246] ([246,247] string[247,250|248,249]="c" )[250,251] ;[251,252] name[254,259] name[260,265] name[266,269] =[270,271] name[272,276] ([276,277] string[277,280|278,279]="d" )[280,281] ;[281,282] name[284,289] name[290,295] =[296,297] name[298,302] ([302,303] string[303,306|304,305]="e" )[306,307] ;[307,308] name[310,317] .[317,318] name[318,321] ([321,322] name[322,325] ,[325,326] name[327,330] ,[330,331] name[332,337] )[337,338] ;[338,339] }[340,341] name[342,345] ([345,346] )[346,347] ;[347,348] end=349
```

## parses: tree

```
Program[0,349] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,13] name="open"
    params: Identifier[14,18] name="name"
    body: BlockStatement[20,87]
      body: ReturnStatement[23,85]
        argument: ObjectExpression[30,84]
          properties: Property[32,82] computed method kind="init"
            key: MemberExpression[33,47]
              object: Identifier[33,39] name="Symbol"
              property: Identifier[40,47] name="dispose"
            value: FunctionExpression[48,82]
              body: BlockStatement[51,82]
                body: ExpressionStatement[53,80]
                  expression: CallExpression[53,79]
                    callee: MemberExpression[53,64]
                      object: Identifier[53,60] name="console"
                      property: Identifier[61,64] name="log"
                    arguments[0]: Literal[65,72] value="close" raw="\"close\""
                    arguments[1]: Identifier[74,78] name="name"
  body[1]: BlockStatement[88,199]
    body[0]: VariableDeclaration[91,115] kind="using"
      declarations: VariableDeclarator[97,114]
        id: Identifier[97,102] name="first"
        init: CallExpression[105,114]
          callee: Identifier[105,109] name="open"
          arguments: Literal[110,113] value="a" raw="\"a\""
    body[1]: VariableDeclaration[117,142] kind="using"
      declarations: VariableDeclarator[123,141]
        id: Identifier[123,129] name="second"
        init: CallExpression[132,141]
          callee: Identifier[132,136] name="open"
          arguments: Literal[137,140] value="b" raw="\"b\""
    body[2]: VariableDeclaration[144,162] kind="using"
      declarations: VariableDeclarator[150,161]
        id: Identifier[150,154] name="none"
        init: Literal[157,161] raw="null"
    body[3]: ExpressionStatement[164,197]
      expression: CallExpression[164,196]
        callee: MemberExpression[164,175]
          object: Identifier[164,171] name="console"
          property: Identifier[172,175] name="log"
        arguments[0]: Identifier[176,181] name="first"
        arguments[1]: Identifier[183,189] name="second"
        arguments[2]: Identifier[191,195] name="none"
  body[2]: FunctionDeclaration[200,341] async
    id: Identifier[215,218] name="run"
    body: BlockStatement[221,341]
      body[0]: VariableDeclaration[224,252] kind="await using"
        declarations: VariableDeclarator[236,251]
          id: Identifier[236,239] name="one"
          init: CallExpression[242,251]
            callee: Identifier[242,246] name="open"
            arguments: Literal[247,250] value="c" raw="\"c\""
      body[1]: VariableDeclaration[254,282] kind="await using"
        declarations: VariableDeclarator[266,281]
          id: Identifier[266,269] name="two"
          init: CallExpression[272,281]
            callee: Identifier[272,276] name="open"
            arguments: Literal[277,280] value="d" raw="\"d\""
      body[2]: VariableDeclaration[284,308] kind="using"
        declarations: VariableDeclarator[290,307]
          id: Identifier[290,295] name="three"
          init: CallExpression[298,307]
            callee: Identifier[298,302] name="open"
            arguments: Literal[303,306] value="e" raw="\"e\""
      body[3]: ExpressionStatement[310,339]
        expression: CallExpression[310,338]
          callee: MemberExpression[310,321]
            object: Identifier[310,317] name="console"
            property: Identifier[318,321] name="log"
          arguments[0]: Identifier[322,325] name="one"
          arguments[1]: Identifier[327,330] name="two"
          arguments[2]: Identifier[332,337] name="three"
  body[3]: ExpressionStatement[342,348]
    expression: CallExpression[342,347]
      callee: Identifier[342,345] name="run"
```

## prints {"mode":"beautify"}: code

```
function open(name) {
  return {
    [Symbol.dispose]() {
      console.log("close", name);
    }
  };
}
{
  using first = open("a");
  using second = open("b");
  using none = null;
  console.log(first, second, none);
}
async function run() {
  await using one = open("c");
  await using two = open("d");
  using three = open("e");
  console.log(one, two, three);
}
run();
```

## prints {"mode":"minify"}: code

```
function open(name){return{[Symbol.dispose](){console.log("close",name)}}}{using first=open("a");using second=open("b");using none=null;console.log(first,second,none)}async function run(){await using one=open("c");await using two=open("d");using three=open("e");console.log(one,two,three)}run();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function open(name){return{[Symbol.dispose](){console.log("close",name)}}}{using first=open("a"),second=open("b"),none=null;console.log(first,second,none)}(async function(){await using one=open("c"),two=open("d");using three=open("e");console.log(one,two,three)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function open(name){return{[Symbol.dispose](){console.log("close",name)}}}{using first=open("a"),second=open("b"),none=null;console.log(first,second,none)}async function run(){await using one=open("c"),two=open("d");using three=open("e");console.log(one,two,three)}run();
```

## prints {"mode":"copy"}: code

```
function open(name) {
	return { [Symbol.dispose]() { console.log("close", name); } };
}
{
	using first = open("a");
	using second = open("b");
	using none = null;
	console.log(first, second, none);
}
async function run() {
	await using one = open("c");
	await using two = open("d");
	using three = open("e");
	console.log(one, two, three);
}
run();

```
