## tokenizes: tokens

```
comment[0,75|2,75|0,2]// const[76,81] name[82,84] =[85,86] ([87,88] name[88,89] )[89,90] =>[91,93] name[94,95] ;[95,96] var[97,100] name[101,102] =[103,104] {[105,106] name[108,109] :[109,110] function[111,119] ([120,121] )[121,122] {[123,124] return[127,133] this[134,138] ==/!=/===/!==[139,142] name[143,144] ;[144,145] }[147,148] }[149,150] ;[150,151] var[152,155] name[156,161] =[162,163] num[164,165] ;[165,166] function[167,175] name[176,180] ([180,181] )[181,182] {[183,184] name[186,191] ++/--[191,193] ;[193,194] return[196,202] name[203,208] ;[208,209] }[210,211] name[212,219] .[219,220] name[220,223] ([223,224] name[224,226] ([226,227] name[227,231] ([231,232] )[232,233] )[233,234] ,[234,235] name[236,238] ([238,239] )[239,240] ,[240,241] name[242,244] ([244,245] name[245,254] )[254,255] ,[255,256] name[257,259] ([259,260] name[260,265] ,[265,266] num[267,268] )[268,269] ,[269,270] [[271,272] name[272,274] ([274,275] name[275,276] )[276,277] ][277,278] [[278,279] num[279,280] ][280,281] ==/!=/===/!==[282,285] name[286,287] )[287,288] ;[288,289] comment[290,346|292,346|290,292]// name[347,354] .[354,355] name[355,358] ([358,359] name[359,361] ([361,362] name[362,363] .[363,364] name[364,365] )[365,366] ([366,367] )[367,368] ,[368,369] name[370,372] ([372,373] name[373,377] )[377,378] ([378,379] )[379,380] ,[380,381] name[382,384] ([384,385] name[385,386] [[386,387] string[387,390|388,389]="m" ][390,391] )[391,392] ([392,393] )[393,394] )[394,395] ;[395,396] comment[397,467|399,467|397,399]// const[468,473] name[474,479] =[480,481] name[482,484] ([484,485] function[485,493] ([494,495] )[495,496] {[497,498] }[498,499] )[499,500] ;[500,501] name[502,509] .[509,510] name[510,513] ([513,514] name[514,519] .[519,520] name[520,524] ,[524,525] name[526,528] ([528,529] name[529,534] )[534,535] +/-[536,537] num[538,539] ,[539,540] name[541,543] ([543,544] ([544,545] )[545,546] =>[547,549] num[550,551] )[551,552] ([552,553] )[553,554] ,[554,555] typeof[556,562] name[563,565] ([565,566] function[566,574] ([575,576] )[576,577] {[578,579] }[579,580] )[580,581] )[581,582] ;[582,583] try[584,587] {[588,589] name[591,593] ([593,594] )[594,595] ([595,596] )[596,597] ;[597,598] }[599,600] catch[601,606] ([607,608] name[608,613] )[613,614] {[615,616] name[618,625] .[625,626] name[626,629] ([629,630] name[630,635] .[635,636] name[636,640] )[640,641] ;[641,642] }[643,644] end=645
```

## parses: tree

```
Program[0,645] sourceType="module"
  body[0]: VariableDeclaration[76,96] kind="const"
    declarations: VariableDeclarator[82,95]
      id: Identifier[82,84] name="id"
      init: ArrowFunctionExpression[87,95] expression
        params: Identifier[88,89] name="x"
        body: Identifier[94,95] name="x"
  body[1]: VariableDeclaration[97,151] kind="var"
    declarations: VariableDeclarator[101,150]
      id: Identifier[101,102] name="o"
      init: ObjectExpression[105,150]
        properties: Property[108,148] kind="init"
          key: Identifier[108,109] name="m"
          value: FunctionExpression[111,148]
            body: BlockStatement[123,148]
              body: ReturnStatement[127,145]
                argument: BinaryExpression[134,144] operator="==="
                  left: ThisExpression[134,138]
                  right: Identifier[143,144] name="o"
  body[2]: VariableDeclaration[152,166] kind="var"
    declarations: VariableDeclarator[156,165]
      id: Identifier[156,161] name="count"
      init: Literal[164,165] value=0 raw="0"
  body[3]: FunctionDeclaration[167,211]
    id: Identifier[176,180] name="side"
    body: BlockStatement[183,211]
      body[0]: ExpressionStatement[186,194]
        expression: UpdateExpression[186,193] operator="++"
          argument: Identifier[186,191] name="count"
      body[1]: ReturnStatement[196,209]
        argument: Identifier[203,208] name="count"
  body[4]: ExpressionStatement[212,289]
    expression: CallExpression[212,288]
      callee: MemberExpression[212,223]
        object: Identifier[212,219] name="console"
        property: Identifier[220,223] name="log"
      arguments[0]: CallExpression[224,234]
        callee: Identifier[224,226] name="id"
        arguments: CallExpression[227,233]
          callee: Identifier[227,231] name="side"
      arguments[1]: CallExpression[236,240]
        callee: Identifier[236,238] name="id"
      arguments[2]: CallExpression[242,255]
        callee: Identifier[242,244] name="id"
        arguments: Identifier[245,254] name="undefined"
      arguments[3]: CallExpression[257,269]
        callee: Identifier[257,259] name="id"
        arguments[0]: Identifier[260,265] name="count"
        arguments[1]: Literal[267,268] value=1 raw="1"
      arguments[4]: BinaryExpression[271,287] operator="==="
        left: MemberExpression[271,281] computed
          object: ArrayExpression[271,278]
            elements: CallExpression[272,277]
              callee: Identifier[272,274] name="id"
              arguments: Identifier[275,276] name="o"
          property: Literal[279,280] value=0 raw="0"
        right: Identifier[286,287] name="o"
  body[5]: ExpressionStatement[347,396]
    expression: CallExpression[347,395]
      callee: MemberExpression[347,358]
        object: Identifier[347,354] name="console"
        property: Identifier[355,358] name="log"
      arguments[0]: CallExpression[359,368]
        callee: CallExpression[359,366]
          callee: Identifier[359,361] name="id"
          arguments: MemberExpression[362,365]
            object: Identifier[362,363] name="o"
            property: Identifier[364,365] name="m"
      arguments[1]: CallExpression[370,380]
        callee: CallExpression[370,378]
          callee: Identifier[370,372] name="id"
          arguments: Identifier[373,377] name="side"
      arguments[2]: CallExpression[382,394]
        callee: CallExpression[382,392]
          callee: Identifier[382,384] name="id"
          arguments: MemberExpression[385,391] computed
            object: Identifier[385,386] name="o"
            property: Literal[387,390] value="m" raw="\"m\""
  body[6]: VariableDeclaration[468,501] kind="const"
    declarations: VariableDeclarator[474,500]
      id: Identifier[474,479] name="named"
      init: CallExpression[482,500]
        callee: Identifier[482,484] name="id"
        arguments: FunctionExpression[485,499]
          body: BlockStatement[497,499]
  body[7]: ExpressionStatement[502,583]
    expression: CallExpression[502,582]
      callee: MemberExpression[502,513]
        object: Identifier[502,509] name="console"
        property: Identifier[510,513] name="log"
      arguments[0]: MemberExpression[514,524]
        object: Identifier[514,519] name="named"
        property: Identifier[520,524] name="name"
      arguments[1]: BinaryExpression[526,539] operator="+"
        left: CallExpression[526,535]
          callee: Identifier[526,528] name="id"
          arguments: Identifier[529,534] name="count"
        right: Literal[538,539] value=1 raw="1"
      arguments[2]: CallExpression[541,554]
        callee: CallExpression[541,552]
          callee: Identifier[541,543] name="id"
          arguments: ArrowFunctionExpression[544,551] expression
            body: Literal[550,551] value=2 raw="2"
      arguments[3]: UnaryExpression[556,581] prefix operator="typeof"
        argument: CallExpression[563,581]
          callee: Identifier[563,565] name="id"
          arguments: FunctionExpression[566,580]
            body: BlockStatement[578,580]
  body[8]: TryStatement[584,644]
    block: BlockStatement[588,600]
      body: ExpressionStatement[591,598]
        expression: CallExpression[591,597]
          callee: CallExpression[591,595]
            callee: Identifier[591,593] name="id"
    handler: CatchClause[601,644]
      param: Identifier[608,613] name="error"
      body: BlockStatement[615,644]
        body: ExpressionStatement[618,642]
          expression: CallExpression[618,641]
            callee: MemberExpression[618,629]
              object: Identifier[618,625] name="console"
              property: Identifier[626,629] name="log"
            arguments: MemberExpression[630,640]
              object: Identifier[630,635] name="error"
              property: Identifier[636,640] name="name"
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
var o =
  {
    m: function() {
      return this === o;
    }
  };
var count = 0;
function side() {
  count++;
  return count;
}
console.log(id(side()), id(), id(undefined), id(count, 1), [id(o)][0] === o);
console.log(id(o.m)(), id(side)(), id(o["m"])());
const named = id(function() {});
console.log(named.name, id(count) + 1, id(() => 2)(), typeof id(function() {}));
try {
  id()();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
const id=x=>x;var o={m:function(){return this===o}};var count=0;function side(){count++;return count}console.log(id(side()),id(),id(undefined),id(count,1),[id(o)][0]===o);console.log(id(o.m)(),id(side)(),id(o["m"])());const named=id(function(){});console.log(named.name,id(count)+1,id(()=>2)(),typeof id(function(){}));try{id()()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let id=x=>x;var o={m:function(){return this===o}},count=0;function side(){return count++,count}console.log(side(),void 0,void 0,count,o===o),console.log((0,o.m)(),side(),(0,o.m)());let named=id(function(){});console.log(named.name,id(count)+1,id(()=>2)(),typeof id(function(){}));try{id()()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const id=x=>x;var o={m:function(){return this===o}},count=0;function side(){return count++,count}console.log(id(side()),id(),id(void 0),id(count),id(o)===o),console.log(id(o.m)(),id(side)(),id(o.m)());const named=id(function(){});console.log(named.name,id(count)+1,id(()=>2)(),typeof id(function(){}));try{id()()}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
// A call of a function returning its first parameter prints that argument.
const id = (x) => x;
var o = {
	m: function () {
		return this === o;
	}
};
var count = 0;
function side() {
	count++;
	return count;
}
console.log(id(side()), id(), id(undefined), id(count, 1), [id(o)][0] === o);
// Called, a member it returns is called with no `this`.
console.log(id(o.m)(), id(side)(), id(o["m"])());
// A value it would name, an operand and a function called stay calls.
const named = id(function () {});
console.log(named.name, id(count) + 1, id(() => 2)(), typeof id(function () {}));
try {
	id()();
} catch (error) {
	console.log(error.name);
}

```
