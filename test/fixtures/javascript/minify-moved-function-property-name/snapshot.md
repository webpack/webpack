## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,16|9,15]="global" ;[16,17] function[18,26] name[27,31] ([31,32] name[32,38] ,[38,39] name[40,47] )[47,48] {[49,50] ([52,53] function[53,61] ([62,63] name[63,64] ,[64,65] name[66,73] )[73,74] {[75,76] name[79,85] .[85,86] name[86,93] =[94,95] name[96,103] ([103,104] )[104,105] ;[105,106] }[108,109] )[109,110] ([110,111] num[111,112] ,[112,113] function[114,122] ([123,124] )[124,125] {[126,127] return[130,136] name[137,144] .[144,145] name[145,146] +/-[147,148] string[149,152|150,151]="-" +/-[153,154] typeof[155,161] name[162,169] ;[169,170] }[172,173] )[173,174] ;[174,175] }[176,177] var[178,181] name[182,187] =[188,189] {[190,191] }[191,192] ;[192,193] name[194,198] ([198,199] name[199,204] ,[204,205] {[206,207] name[208,209] :[209,210] string[211,221|212,220]="property" }[222,223] )[223,224] ;[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,243] .[243,244] name[244,251] )[251,252] ;[252,253] function[254,262] name[263,271] ([271,272] name[272,278] )[278,279] {[280,281] ([283,284] function[284,292] ([293,294] name[294,295] ,[295,296] name[297,304] )[304,305] {[306,307] name[310,316] .[316,317] name[317,324] =[325,326] name[327,334] ([334,335] )[335,336] ;[336,337] }[339,340] )[340,341] ([341,342] num[342,343] ,[343,344] function[345,353] ([354,355] )[355,356] {[357,358] name[361,362] :[362,363] for[364,367] ([368,369] ;[369,370] ;[370,371] )[371,372] break[373,378] name[379,380] ;[380,381] return[384,390] string[391,398|392,397]="label" ;[398,399] }[401,402] )[402,403] ;[403,404] }[405,406] var[407,410] name[411,417] =[418,419] {[420,421] }[421,422] ;[422,423] name[424,432] ([432,433] name[433,439] )[439,440] ;[440,441] name[442,449] .[449,450] name[450,453] ([453,454] name[454,460] .[460,461] name[461,468] )[468,469] ;[469,470] function[471,479] name[480,489] ([489,490] name[490,496] )[496,497] {[498,499] ([501,502] function[502,510] ([511,512] name[512,513] ,[513,514] name[515,522] )[522,523] {[524,525] name[528,534] .[534,535] name[535,542] =[543,544] name[545,552] ([552,553] )[553,554] ;[554,555] }[557,558] )[558,559] ([559,560] num[560,561] ,[561,562] function[563,571] ([572,573] )[573,574] {[575,576] return[579,585] name[586,587] ;[587,588] }[590,591] )[591,592] ;[592,593] }[594,595] var[596,599] name[600,605] =[606,607] {[608,609] }[609,610] ;[610,611] name[612,621] ([621,622] name[622,627] )[627,628] ;[628,629] name[630,637] .[637,638] name[638,641] ([641,642] name[642,647] .[647,648] name[648,655] )[655,656] ;[656,657] end=658
```

## parses: tree

```
Program[0,658] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="g"
      init: Literal[8,16] value="global" raw="\"global\""
  body[1]: FunctionDeclaration[18,177]
    id: Identifier[27,31] name="load"
    params[0]: Identifier[32,38] name="module"
    params[1]: Identifier[40,47] name="require"
    body: BlockStatement[49,177]
      body: ExpressionStatement[52,175]
        expression: CallExpression[52,174]
          callee: FunctionExpression[53,109]
            params[0]: Identifier[63,64] name="g"
            params[1]: Identifier[66,73] name="factory"
            body: BlockStatement[75,109]
              body: ExpressionStatement[79,106]
                expression: AssignmentExpression[79,105] operator="="
                  left: MemberExpression[79,93]
                    object: Identifier[79,85] name="module"
                    property: Identifier[86,93] name="exports"
                  right: CallExpression[96,105]
                    callee: Identifier[96,103] name="factory"
          arguments[0]: Literal[111,112] value=0 raw="0"
          arguments[1]: FunctionExpression[114,173]
            body: BlockStatement[126,173]
              body: ReturnStatement[130,170]
                argument: BinaryExpression[137,169] operator="+"
                  left: BinaryExpression[137,152] operator="+"
                    left: MemberExpression[137,146]
                      object: Identifier[137,144] name="require"
                      property: Identifier[145,146] name="g"
                    right: Literal[149,152] value="-" raw="\"-\""
                  right: UnaryExpression[155,169] prefix operator="typeof"
                    argument: Identifier[162,169] name="require"
  body[2]: VariableDeclaration[178,193] kind="var"
    declarations: VariableDeclarator[182,192]
      id: Identifier[182,187] name="first"
      init: ObjectExpression[190,192]
  body[3]: ExpressionStatement[194,225]
    expression: CallExpression[194,224]
      callee: Identifier[194,198] name="load"
      arguments[0]: Identifier[199,204] name="first"
      arguments[1]: ObjectExpression[206,223]
        properties: Property[208,221] kind="init"
          key: Identifier[208,209] name="g"
          value: Literal[211,221] value="property" raw="\"property\""
  body[4]: ExpressionStatement[226,253]
    expression: CallExpression[226,252]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments: MemberExpression[238,251]
        object: Identifier[238,243] name="first"
        property: Identifier[244,251] name="exports"
  body[5]: FunctionDeclaration[254,406]
    id: Identifier[263,271] name="labelled"
    params: Identifier[272,278] name="module"
    body: BlockStatement[280,406]
      body: ExpressionStatement[283,404]
        expression: CallExpression[283,403]
          callee: FunctionExpression[284,340]
            params[0]: Identifier[294,295] name="g"
            params[1]: Identifier[297,304] name="factory"
            body: BlockStatement[306,340]
              body: ExpressionStatement[310,337]
                expression: AssignmentExpression[310,336] operator="="
                  left: MemberExpression[310,324]
                    object: Identifier[310,316] name="module"
                    property: Identifier[317,324] name="exports"
                  right: CallExpression[327,336]
                    callee: Identifier[327,334] name="factory"
          arguments[0]: Literal[342,343] value=0 raw="0"
          arguments[1]: FunctionExpression[345,402]
            body: BlockStatement[357,402]
              body[0]: LabeledStatement[361,381]
                label: Identifier[361,362] name="g"
                body: ForStatement[364,381]
                  body: BreakStatement[373,381]
                    label: Identifier[379,380] name="g"
              body[1]: ReturnStatement[384,399]
                argument: Literal[391,398] value="label" raw="\"label\""
  body[6]: VariableDeclaration[407,423] kind="var"
    declarations: VariableDeclarator[411,422]
      id: Identifier[411,417] name="second"
      init: ObjectExpression[420,422]
  body[7]: ExpressionStatement[424,441]
    expression: CallExpression[424,440]
      callee: Identifier[424,432] name="labelled"
      arguments: Identifier[433,439] name="second"
  body[8]: ExpressionStatement[442,470]
    expression: CallExpression[442,469]
      callee: MemberExpression[442,453]
        object: Identifier[442,449] name="console"
        property: Identifier[450,453] name="log"
      arguments: MemberExpression[454,468]
        object: Identifier[454,460] name="second"
        property: Identifier[461,468] name="exports"
  body[9]: FunctionDeclaration[471,595]
    id: Identifier[480,489] name="shadowing"
    params: Identifier[490,496] name="module"
    body: BlockStatement[498,595]
      body: ExpressionStatement[501,593]
        expression: CallExpression[501,592]
          callee: FunctionExpression[502,558]
            params[0]: Identifier[512,513] name="g"
            params[1]: Identifier[515,522] name="factory"
            body: BlockStatement[524,558]
              body: ExpressionStatement[528,555]
                expression: AssignmentExpression[528,554] operator="="
                  left: MemberExpression[528,542]
                    object: Identifier[528,534] name="module"
                    property: Identifier[535,542] name="exports"
                  right: CallExpression[545,554]
                    callee: Identifier[545,552] name="factory"
          arguments[0]: Literal[560,561] value=0 raw="0"
          arguments[1]: FunctionExpression[563,591]
            body: BlockStatement[575,591]
              body: ReturnStatement[579,588]
                argument: Identifier[586,587] name="g"
  body[10]: VariableDeclaration[596,611] kind="var"
    declarations: VariableDeclarator[600,610]
      id: Identifier[600,605] name="third"
      init: ObjectExpression[608,610]
  body[11]: ExpressionStatement[612,629]
    expression: CallExpression[612,628]
      callee: Identifier[612,621] name="shadowing"
      arguments: Identifier[622,627] name="third"
  body[12]: ExpressionStatement[630,657]
    expression: CallExpression[630,656]
      callee: MemberExpression[630,641]
        object: Identifier[630,637] name="console"
        property: Identifier[638,641] name="log"
      arguments: MemberExpression[642,655]
        object: Identifier[642,647] name="third"
        property: Identifier[648,655] name="exports"
```

## prints {"mode":"beautify"}: code

```
var g = "global";
function load(module, require) {
  (
    function (g, factory) {
      module.exports = factory();
    }
  )(0, function () {
    return require.g + "-" + typeof require;
  });
}
var first = {};
load(first, { g: "property" });
console.log(first.exports);
function labelled(module) {
  (
    function (g, factory) {
      module.exports = factory();
    }
  )(0, function () {
    g: for (;;) break g;
    return "label";
  });
}
var second = {};
labelled(second);
console.log(second.exports);
function shadowing(module) {
  (
    function (g, factory) {
      module.exports = factory();
    }
  )(0, function () {
    return g;
  });
}
var third = {};
shadowing(third);
console.log(third.exports);
```

## prints {"mode":"minify"}: code

```
var g="global";function load(module,require){(function(g,factory){module.exports=factory()})(0,function(){return require.g+"-"+typeof require})}var first={};load(first,{g:"property"});console.log(first.exports);function labelled(module){(function(g,factory){module.exports=factory()})(0,function(){g:for(;;)break g;return"label"})}var second={};labelled(second);console.log(second.exports);function shadowing(module){(function(g,factory){module.exports=factory()})(0,function(){return g})}var third={};shadowing(third);console.log(third.exports);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var g="global";function load(module,require){module.exports=require.g+"-"+typeof require}var first={};load(first,{g:"property"}),console.log(first.exports);function labelled(module){module.exports="label"}var second={};labelled(second),console.log(second.exports);function shadowing(module){!function(g,factory){module.exports=factory()}(0,function(){return g})}var third={};shadowing(third),console.log(third.exports);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var g="global";function load(o,r){o.exports=r.g+"-"+typeof r}var first={};load(first,{g:"property"}),console.log(first.exports);function labelled(o){o.exports="label"}var second={};labelled(second),console.log(second.exports);function shadowing(o){!function(r,e){o.exports=e()}(0,function(){return g})}var third={};shadowing(third),console.log(third.exports);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var first={};!function(module,require){module.exports=require.g+"-"+typeof require}(first,{g:"property"}),console.log(first.exports);var second={};!function(module){module.exports="label"}(second),console.log(second.exports);var third={};!function(module){!function(g,factory){module.exports=factory()}(0,function(){return"global"})}(third),console.log(third.exports);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var o={};!function(o,r){o.exports=r.g+"-"+typeof r}(o,{g:"property"}),console.log(o.exports);var r={};!function(o){o.exports="label"}(r),console.log(r.exports);var e={};!function(o){!function(r,e){o.exports=e()}(0,function(){return"global"})}(e),console.log(e.exports);
```

## prints {"mode":"copy"}: code

```
var g = "global";
function load(module, require) {
	(function (g, factory) {
		module.exports = factory();
	})(0, function () {
		return require.g + "-" + typeof require;
	});
}
var first = {};
load(first, { g: "property" });
console.log(first.exports);
function labelled(module) {
	(function (g, factory) {
		module.exports = factory();
	})(0, function () {
		g: for (;;) break g;
		return "label";
	});
}
var second = {};
labelled(second);
console.log(second.exports);
function shadowing(module) {
	(function (g, factory) {
		module.exports = factory();
	})(0, function () {
		return g;
	});
}
var third = {};
shadowing(third);
console.log(third.exports);

```
