## tokenizes: tokens

```
comment[0,86|2,86|0,2]// comment[87,151|89,151|87,89]// const[152,157] name[158,162] =[163,164] ([165,166] function[166,174] name[175,180] ([180,181] name[181,186] )[186,187] {[188,189] const[191,196] name[197,201] =[202,203] name[204,209] ;[209,210] try[212,215] {[216,217] throw[220,225] name[226,231] ;[231,232] }[234,235] catch[236,241] ([242,243] name[243,248] )[248,249] {[250,251] name[254,261] .[261,262] name[262,265] ([265,266] name[266,270] ,[270,271] name[272,277] )[277,278] ;[278,279] }[281,282] const[284,289] {[290,291] name[292,297] ,[297,298] name[299,302] =[303,304] name[305,310] }[311,312] =[313,314] {[315,316] name[317,322] :[322,323] name[324,329] }[330,331] ;[331,332] return[334,340] [[341,342] name[342,347] ,[347,348] name[349,354] ,[354,355] name[356,359] ][359,360] ;[360,361] }[362,363] )[363,364] ([364,365] num[365,366] )[366,367] ;[367,368] name[369,376] .[376,377] name[377,380] ([380,381] name[381,385] .[385,386] name[386,390] ([390,391] )[391,392] )[392,393] ;[393,394] const[395,400] name[401,406] =[407,408] ([409,410] function[410,418] name[419,422] ([422,423] name[423,427] )[427,428] {[429,430] try[432,435] {[436,437] throw[440,445] name[446,450] ;[450,451] }[453,454] catch[455,460] ([461,462] name[462,467] )[467,468] {[469,470] name[473,480] .[480,481] name[481,484] ([484,485] name[485,490] )[490,491] ;[491,492] }[494,495] var[497,500] name[501,504] =[505,506] name[507,511] ;[511,512] return[514,520] name[521,525] ;[525,526] }[527,528] )[528,529] ([529,530] num[530,531] )[531,532] ;[532,533] name[534,541] .[541,542] name[542,545] ([545,546] name[546,551] )[551,552] ;[552,553] end=554
```

## parses: tree

```
Program[0,554] sourceType="module"
  body[0]: VariableDeclaration[152,368] kind="const"
    declarations: VariableDeclarator[158,367]
      id: Identifier[158,162] name="kept"
      init: CallExpression[165,367]
        callee: FunctionExpression[166,363]
          id: Identifier[175,180] name="value"
          params: Identifier[181,186] name="value"
          body: BlockStatement[188,363]
            body[0]: VariableDeclaration[191,210] kind="const"
              declarations: VariableDeclarator[197,209]
                id: Identifier[197,201] name="copy"
                init: Identifier[204,209] name="value"
            body[1]: TryStatement[212,282]
              block: BlockStatement[216,235]
                body: ThrowStatement[220,232]
                  argument: Identifier[226,231] name="value"
              handler: CatchClause[236,282]
                param: Identifier[243,248] name="error"
                body: BlockStatement[250,282]
                  body: ExpressionStatement[254,279]
                    expression: CallExpression[254,278]
                      callee: MemberExpression[254,265]
                        object: Identifier[254,261] name="console"
                        property: Identifier[262,265] name="log"
                      arguments[0]: Identifier[266,270] name="copy"
                      arguments[1]: Identifier[272,277] name="error"
            body[2]: VariableDeclaration[284,332] kind="const"
              declarations: VariableDeclarator[290,331]
                id: ObjectPattern[290,312]
                  properties[0]: Property[292,297] shorthand kind="init"
                    key: Identifier[292,297] name="first"
                    value: Identifier[292,297] name="first"
                  properties[1]: Property[299,310] shorthand kind="init"
                    key: Identifier[299,302] name="bar"
                    value: AssignmentPattern[299,310]
                      left: Identifier[299,302] name="bar"
                      right: Identifier[305,310] name="value"
                init: ObjectExpression[315,331]
                  properties: Property[317,329] kind="init"
                    key: Identifier[317,322] name="first"
                    value: Identifier[324,329] name="value"
            body[3]: ReturnStatement[334,361]
              argument: ArrayExpression[341,360]
                elements[0]: Identifier[342,347] name="value"
                elements[1]: Identifier[349,354] name="first"
                elements[2]: Identifier[356,359] name="bar"
        arguments: Literal[365,366] value=1 raw="1"
  body[1]: ExpressionStatement[369,394]
    expression: CallExpression[369,393]
      callee: MemberExpression[369,380]
        object: Identifier[369,376] name="console"
        property: Identifier[377,380] name="log"
      arguments: CallExpression[381,392]
        callee: MemberExpression[381,390]
          object: Identifier[381,385] name="kept"
          property: Identifier[386,390] name="join"
  body[2]: VariableDeclaration[395,533] kind="const"
    declarations: VariableDeclarator[401,532]
      id: Identifier[401,406] name="again"
      init: CallExpression[409,532]
        callee: FunctionExpression[410,528]
          id: Identifier[419,422] name="own"
          params: Identifier[423,427] name="item"
          body: BlockStatement[429,528]
            body[0]: TryStatement[432,495]
              block: BlockStatement[436,454]
                body: ThrowStatement[440,451]
                  argument: Identifier[446,450] name="item"
              handler: CatchClause[455,495]
                param: Identifier[462,467] name="error"
                body: BlockStatement[469,495]
                  body: ExpressionStatement[473,492]
                    expression: CallExpression[473,491]
                      callee: MemberExpression[473,484]
                        object: Identifier[473,480] name="console"
                        property: Identifier[481,484] name="log"
                      arguments: Identifier[485,490] name="error"
            body[1]: VariableDeclaration[497,512] kind="var"
              declarations: VariableDeclarator[501,511]
                id: Identifier[501,504] name="own"
                init: Identifier[507,511] name="item"
            body[2]: ReturnStatement[514,526]
              argument: Identifier[521,525] name="item"
        arguments: Literal[530,531] value=2 raw="2"
  body[3]: ExpressionStatement[534,553]
    expression: CallExpression[534,552]
      callee: MemberExpression[534,545]
        object: Identifier[534,541] name="console"
        property: Identifier[542,545] name="log"
      arguments: Identifier[546,551] name="again"
```

## prints {"mode":"beautify"}: code

```
const kept =
  function value(value) {
    const copy = value;
    try {
      throw value;
    } catch (error) {
      console.log(copy, error);
    }
    const { first, bar = value } = { first: value };
    return [value, first, bar];
  }(1);
console.log(kept.join());
const again =
  function own(item) {
    try {
      throw item;
    } catch (error) {
      console.log(error);
    }
    var own = item;
    return item;
  }(2);
console.log(again);
```

## prints {"mode":"minify"}: code

```
const kept=function value(value){const copy=value;try{throw value}catch(error){console.log(copy,error)}const{first,bar=value}={first:value};return[value,first,bar]}(1);console.log(kept.join());const again=function own(item){try{throw item}catch(error){console.log(error)}var own=item;return item}(2);console.log(again);
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const kept=function(){try{throw 1}catch(o){console.log(1,o)}let{first:o,bar:r=1}={first:1};return[1,o,r]}();console.log(kept.join());const again=function(){try{throw 2}catch(o){console.log(o)}return 2}();console.log(again);
```

## prints {"mode":"minify","sourceType":"script","compress":{"keepFnames":true},"mangle":false}: code

```
const kept=function value(){try{throw 1}catch(error){console.log(1,error)}let{first,bar=1}={first:1};return[1,first,bar]}();console.log(kept.join());const again=function own(){try{throw 2}catch(error){console.log(error)}return 2}();console.log(again);
```

## prints {"mode":"copy"}: code

```
// A parameter or `var` spelled like its function hides the function's own name, which
// stays a name where its constant takes the place of its reads.
const kept = (function value(value) {
	const copy = value;
	try {
		throw value;
	} catch (error) {
		console.log(copy, error);
	}
	const { first, bar = value } = { first: value };
	return [value, first, bar];
})(1);
console.log(kept.join());
const again = (function own(item) {
	try {
		throw item;
	} catch (error) {
		console.log(error);
	}
	var own = item;
	return item;
})(2);
console.log(again);

```
