## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] name[33,36] .[36,37] name[37,41] ([41,42] string[42,48|43,47]="load" )[48,49] ;[49,50] return[52,58] num[59,60] ;[60,61] }[62,63] function[64,72] name[73,77] ([77,78] name[78,79] ,[79,80] name[81,82] )[82,83] {[84,85] return[87,93] [[94,95] name[95,96] ,[96,97] name[98,99] ][99,100] ;[100,101] }[102,103] function[104,112] name[113,119] ([119,120] )[120,121] {[122,123] const[125,130] name[131,132] =[133,134] name[135,139] ([139,140] )[140,141] ;[141,142] return[144,150] ([151,152] ([152,153] name[153,154] )[154,155] =>[156,158] ([159,160] ([160,161] name[161,162] )[162,163] =>[164,166] name[167,168] +/-[169,170] num[171,172] )[172,173] ([173,174] name[174,175] )[175,176] )[176,177] ([177,178] name[178,179] )[179,180] ;[180,181] }[182,183] function[184,192] name[193,199] ([199,200] name[200,201] )[201,202] {[203,204] var[206,209] name[210,211] ;[211,212] switch[214,220] ([221,222] name[222,223] )[223,224] {[225,226] case[229,233] num[234,235] :[235,236] name[240,241] =[242,243] num[244,245] ;[245,246] break[250,255] ;[255,256] comment[259,277|261,277|259,261]// default[280,287] :[287,288] name[292,293] =[294,295] num[296,297] ;[297,298] }[300,301] return[303,309] name[310,311] ;[311,312] }[313,314] var[315,318] name[319,326] ;[326,327] try[328,331] {[332,333] name[335,342] =[343,344] ([345,346] function[346,354] ([355,356] )[356,357] {[358,359] const[362,367] name[368,369] =[370,371] name[372,376] ([376,377] )[377,378] ;[378,379] return[382,388] ([389,390] )[390,391] =>[392,394] name[395,396] ++/--[396,398] ;[398,399] }[401,402] )[402,403] ([403,404] )[404,405] ([405,406] )[406,407] ;[407,408] }[409,410] catch[411,416] ([417,418] name[418,423] )[423,424] {[425,426] name[428,435] =[436,437] name[438,443] .[443,444] name[444,448] ;[448,449] }[450,451] var[452,455] name[456,460] =[461,462] num[463,464] ;[464,465] var[466,469] name[470,475] =[476,477] num[478,479] ;[479,480] function[481,489] name[490,505] ([505,506] )[506,507] {[508,509] const[511,516] name[517,522] =[523,524] name[525,529] ([529,530] )[530,531] ;[531,532] return[534,540] name[541,546] ==/!=/===/!==[547,550] ([551,552] name[552,556] ?[557,558] void[559,563] num[564,565] :[566,567] void[568,572] name[573,578] )[578,579] ||[580,582] name[583,588] ==/!=/===/!==[589,592] null[593,597] ;[597,598] }[599,600] var[601,604] name[605,611] =[612,613] ([614,615] function[615,623] ([624,625] )[625,626] {[627,628] var[630,633] name[634,635] =[636,637] name[638,642] ([642,643] )[643,644] ;[644,645] return[647,653] name[654,658] ([658,659] name[659,660] ,[660,661] name[662,663] )[663,664] ;[664,665] }[666,667] )[667,668] ([668,669] )[669,670] ;[670,671] name[672,679] .[679,680] name[680,683] ([683,684] name[684,699] ([699,700] )[700,701] ,[701,702] name[703,709] ([709,710] )[710,711] ,[711,712] name[713,719] ([719,720] )[720,721] ,[721,722] name[723,729] ([729,730] num[730,731] )[731,732] ,[732,733] name[734,740] ([740,741] num[741,742] )[742,743] ,[743,744] name[745,752] ,[752,753] name[754,760] ,[760,761] name[762,765] .[765,766] name[766,770] ([770,771] )[771,772] )[772,773] ;[773,774] end=775
```

## parses: tree

```
Program[0,775] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,27] name="load"
    body: BlockStatement[30,63]
      body[0]: ExpressionStatement[33,50]
        expression: CallExpression[33,49]
          callee: MemberExpression[33,41]
            object: Identifier[33,36] name="log"
            property: Identifier[37,41] name="push"
          arguments: Literal[42,48] value="load" raw="\"load\""
      body[1]: ReturnStatement[52,61]
        argument: Literal[59,60] value=5 raw="5"
  body[2]: FunctionDeclaration[64,103]
    id: Identifier[73,77] name="pair"
    params[0]: Identifier[78,79] name="a"
    params[1]: Identifier[81,82] name="b"
    body: BlockStatement[84,103]
      body: ReturnStatement[87,101]
        argument: ArrayExpression[94,100]
          elements[0]: Identifier[95,96] name="a"
          elements[1]: Identifier[98,99] name="b"
  body[3]: FunctionDeclaration[104,183]
    id: Identifier[113,119] name="nested"
    body: BlockStatement[122,183]
      body[0]: VariableDeclaration[125,142] kind="const"
        declarations: VariableDeclarator[131,141]
          id: Identifier[131,132] name="x"
          init: CallExpression[135,141]
            callee: Identifier[135,139] name="load"
      body[1]: ReturnStatement[144,181]
        argument: CallExpression[151,180]
          callee: ArrowFunctionExpression[152,176] expression
            params: Identifier[153,154] name="a"
            body: CallExpression[159,176]
              callee: ArrowFunctionExpression[160,172] expression
                params: Identifier[161,162] name="b"
                body: BinaryExpression[167,172] operator="+"
                  left: Identifier[167,168] name="b"
                  right: Literal[171,172] value=1 raw="1"
              arguments: Identifier[174,175] name="a"
          arguments: Identifier[178,179] name="x"
  body[4]: FunctionDeclaration[184,314]
    id: Identifier[193,199] name="chosen"
    params: Identifier[200,201] name="w"
    body: BlockStatement[203,314]
      body[0]: VariableDeclaration[206,212] kind="var"
        declarations: VariableDeclarator[210,211]
          id: Identifier[210,211] name="u"
      body[1]: SwitchStatement[214,301]
        discriminant: Identifier[222,223] name="w"
        cases[0]: SwitchCase[229,256]
          test: Literal[234,235] value=1 raw="1"
          consequent[0]: ExpressionStatement[240,246]
            expression: AssignmentExpression[240,245] operator="="
              left: Identifier[240,241] name="u"
              right: Literal[244,245] value=1 raw="1"
          consequent[1]: BreakStatement[250,256]
        cases[1]: SwitchCase[280,298]
          consequent: ExpressionStatement[292,298]
            expression: AssignmentExpression[292,297] operator="="
              left: Identifier[292,293] name="u"
              right: Literal[296,297] value=2 raw="2"
      body[2]: ReturnStatement[303,312]
        argument: Identifier[310,311] name="u"
  body[5]: VariableDeclaration[315,327] kind="var"
    declarations: VariableDeclarator[319,326]
      id: Identifier[319,326] name="written"
  body[6]: TryStatement[328,451]
    block: BlockStatement[332,410]
      body: ExpressionStatement[335,408]
        expression: AssignmentExpression[335,407] operator="="
          left: Identifier[335,342] name="written"
          right: CallExpression[345,407]
            callee: CallExpression[345,405]
              callee: FunctionExpression[346,402]
                body: BlockStatement[358,402]
                  body[0]: VariableDeclaration[362,379] kind="const"
                    declarations: VariableDeclarator[368,378]
                      id: Identifier[368,369] name="x"
                      init: CallExpression[372,378]
                        callee: Identifier[372,376] name="load"
                  body[1]: ReturnStatement[382,399]
                    argument: ArrowFunctionExpression[389,398] expression
                      body: UpdateExpression[395,398] operator="++"
                        argument: Identifier[395,396] name="x"
    handler: CatchClause[411,451]
      param: Identifier[418,423] name="error"
      body: BlockStatement[425,451]
        body: ExpressionStatement[428,449]
          expression: AssignmentExpression[428,448] operator="="
            left: Identifier[428,435] name="written"
            right: MemberExpression[438,448]
              object: Identifier[438,443] name="error"
              property: Identifier[444,448] name="name"
  body[7]: VariableDeclaration[452,465] kind="var"
    declarations: VariableDeclarator[456,464]
      id: Identifier[456,460] name="flag"
      init: Literal[463,464] value=1 raw="1"
  body[8]: VariableDeclaration[466,480] kind="var"
    declarations: VariableDeclarator[470,479]
      id: Identifier[470,475] name="other"
      init: Literal[478,479] value=2 raw="2"
  body[9]: FunctionDeclaration[481,600]
    id: Identifier[490,505] name="unlikeUndefined"
    body: BlockStatement[508,600]
      body[0]: VariableDeclaration[511,532] kind="const"
        declarations: VariableDeclarator[517,531]
          id: Identifier[517,522] name="value"
          init: CallExpression[525,531]
            callee: Identifier[525,529] name="load"
      body[1]: ReturnStatement[534,598]
        argument: LogicalExpression[541,597] operator="||"
          left: BinaryExpression[541,579] operator="==="
            left: Identifier[541,546] name="value"
            right: ConditionalExpression[552,578]
              test: Identifier[552,556] name="flag"
              consequent: UnaryExpression[559,565] prefix operator="void"
                argument: Literal[564,565] value=0 raw="0"
              alternate: UnaryExpression[568,578] prefix operator="void"
                argument: Identifier[573,578] name="other"
          right: BinaryExpression[583,597] operator="==="
            left: Identifier[583,588] name="value"
            right: Literal[593,597] raw="null"
  body[10]: VariableDeclaration[601,671] kind="var"
    declarations: VariableDeclarator[605,670]
      id: Identifier[605,611] name="paired"
      init: CallExpression[614,670]
        callee: FunctionExpression[615,667]
          body: BlockStatement[627,667]
            body[0]: VariableDeclaration[630,645] kind="var"
              declarations: VariableDeclarator[634,644]
                id: Identifier[634,635] name="x"
                init: CallExpression[638,644]
                  callee: Identifier[638,642] name="load"
            body[1]: ReturnStatement[647,665]
              argument: CallExpression[654,664]
                callee: Identifier[654,658] name="pair"
                arguments[0]: Identifier[659,660] name="x"
                arguments[1]: Identifier[662,663] name="x"
  body[11]: ExpressionStatement[672,774]
    expression: CallExpression[672,773]
      callee: MemberExpression[672,683]
        object: Identifier[672,679] name="console"
        property: Identifier[680,683] name="log"
      arguments[0]: CallExpression[684,701]
        callee: Identifier[684,699] name="unlikeUndefined"
      arguments[1]: CallExpression[703,711]
        callee: Identifier[703,709] name="nested"
      arguments[2]: CallExpression[713,721]
        callee: Identifier[713,719] name="nested"
      arguments[3]: CallExpression[723,732]
        callee: Identifier[723,729] name="chosen"
        arguments: Literal[730,731] value=1 raw="1"
      arguments[4]: CallExpression[734,743]
        callee: Identifier[734,740] name="chosen"
        arguments: Literal[741,742] value=2 raw="2"
      arguments[5]: Identifier[745,752] name="written"
      arguments[6]: Identifier[754,760] name="paired"
      arguments[7]: CallExpression[762,772]
        callee: MemberExpression[762,770]
          object: Identifier[762,765] name="log"
          property: Identifier[766,770] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function load() {
  log.push("load");
  return 5;
}
function pair(a, b) {
  return [a, b];
}
function nested() {
  const x = load();
  return ((a) => ((b) => b + 1)(a))(x);
}
function chosen(w) {
  var u;
  switch (w) {
    case 1:
    u = 1;
    break;
    default:
    u = 2;
  }
  return u;
}
var written;
try {
  written =
    function () {
      const x = load();
      return () => x++;
    }()();
} catch (error) {
  written = error.name;
}
var flag = 1;
var other = 2;
function unlikeUndefined() {
  const value = load();
  return value === (flag ? void 0 : void other) || value === null;
}
var paired =
  function () {
    var x = load();
    return pair(x, x);
  }();
console.log(
  unlikeUndefined(),
  nested(),
  nested(),
  chosen(1),
  chosen(2),
  written,
  paired,
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function load(){log.push("load");return 5}function pair(a,b){return[a,b]}function nested(){const x=load();return(a=>(b=>b+1)(a))(x)}function chosen(w){var u;switch(w){case 1:u=1;break;default:u=2}return u}var written;try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var flag=1;var other=2;function unlikeUndefined(){const value=load();return value===(flag?void 0:void other)||value===null}var paired=function(){var x=load();return pair(x,x)}();console.log(unlikeUndefined(),nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015}: code

```
var log=[],written;function load(){return log.push(`load`),5}function pair(a,b){return[a,b]}function nested(){return load()+1}function chosen(w){var u;switch(w){case 1:u=1;break;
//! a kept comment
default:u=2}return u}try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var flag=1,other=2;function unlikeUndefined(){let value=load();return value==null}var paired=function(){var x=load();return pair(x,x)}();console.log(unlikeUndefined(),nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false}: code

```
var log=[],written;function load(){return log.push("load"),5}function pair(a,b){return[a,b]}function nested(){return load()+1}function chosen(w){var u;switch(w){case 1:u=1;break;
//! a kept comment
default:u=2}return u}try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var flag=1,other=2;function unlikeUndefined(){let value=load();return value==null}var paired=function(){var x=load();return pair(x,x)}();console.log(unlikeUndefined(),nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"ecma":2015}: code

```
var log=[],written;function load(){return log.push(`load`),5}function pair(a,b){return[a,b]}function nested(){return load()+1}function chosen(w){var u;switch(w){case 1:u=1;break;
//! a kept comment
default:u=2}return u}try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var flag=1,other=2;function unlikeUndefined(){let value=load();return value==null}var paired=function(){var x=load();return pair(x,x)}();console.log(unlikeUndefined(),nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function load() {
	log.push("load");
	return 5;
}
function pair(a, b) {
	return [a, b];
}
function nested() {
	const x = load();
	return ((a) => ((b) => b + 1)(a))(x);
}
function chosen(w) {
	var u;
	switch (w) {
		case 1:
			u = 1;
			break;
		//! a kept comment
		default:
			u = 2;
	}
	return u;
}
var written;
try {
	written = (function () {
		const x = load();
		return () => x++;
	})()();
} catch (error) {
	written = error.name;
}
var flag = 1;
var other = 2;
function unlikeUndefined() {
	const value = load();
	return value === (flag ? void 0 : void other) || value === null;
}
var paired = (function () {
	var x = load();
	return pair(x, x);
})();
console.log(unlikeUndefined(), nested(), nested(), chosen(1), chosen(2), written, paired, log.join());

```
