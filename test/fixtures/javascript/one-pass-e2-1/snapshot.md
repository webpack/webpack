## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,21] ,[21,22] name[23,30] )[30,31] {[32,33] name[35,42] .[42,43] name[43,46] =[47,48] function[49,57] ([58,59] name[59,65] ,[65,66] name[67,72] )[72,73] {[74,75] return[78,84] name[85,89] ([89,90] name[90,96] ,[96,97] name[98,103] )[103,104] ;[104,105] }[107,108] ;[108,109] name[111,118] .[118,119] name[119,124] =[125,126] function[127,135] ([136,137] name[137,143] ,[143,144] name[145,150] )[150,151] {[152,153] return[156,162] name[163,167] ([167,168] name[168,174] ,[174,175] name[176,181] )[181,182] ;[182,183] }[185,186] ;[186,187] var[189,192] name[193,196] =[197,198] name[199,206] ([206,207] string[207,212|208,211]="lib" )[212,213] ;[213,214] var[216,219] name[220,227] =[228,229] false[230,235] ;[235,236] function[238,246] name[247,251] ([251,252] name[252,258] ,[258,259] name[260,265] )[265,266] {[267,268] if[271,273] ([274,275] !/~[275,276] name[276,283] )[283,284] return[285,291] name[292,298] ([298,299] name[299,304] )[304,305] ;[305,306] var[309,312] name[313,320] =[321,322] name[323,328] .[328,329] name[329,336] ;[336,337] return[340,346] function[347,355] ([356,357] )[357,358] {[359,360] return[364,370] name[371,374] .[374,375] name[375,381] ([381,382] name[382,389] )[389,390] ;[390,391] }[394,395] ;[395,396] }[398,399] }[400,401] var[402,405] name[406,419] =[420,421] {[422,423] }[423,424] ;[424,425] name[426,430] ([430,431] name[431,444] ,[444,445] function[446,454] ([455,456] )[456,457] {[458,459] return[461,467] {[468,469] }[469,470] ;[470,471] }[472,473] )[473,474] ;[474,475] name[476,483] .[483,484] name[484,487] ([487,488] name[488,501] .[501,502] name[502,505] ([505,506] function[506,514] ([515,516] name[516,521] )[521,522] {[523,524] return[526,532] name[533,538] .[538,539] name[539,540] ;[540,541] }[542,543] ,[543,544] {[545,546] name[547,548] :[548,549] num[550,551] }[552,553] )[553,554] )[554,555] ;[555,556] end=557
```

## parses: tree

```
Program[0,557] sourceType="module"
  body[0]: FunctionDeclaration[0,401]
    id: Identifier[9,13] name="load"
    params[0]: Identifier[14,21] name="exports"
    params[1]: Identifier[23,30] name="require"
    body: BlockStatement[32,401]
      body[0]: ExpressionStatement[35,109]
        expression: AssignmentExpression[35,108] operator="="
          left: MemberExpression[35,46]
            object: Identifier[35,42] name="exports"
            property: Identifier[43,46] name="run"
          right: FunctionExpression[49,108]
            params[0]: Identifier[59,65] name="render"
            params[1]: Identifier[67,72] name="props"
            body: BlockStatement[74,108]
              body: ReturnStatement[78,105]
                argument: CallExpression[85,104]
                  callee: Identifier[85,89] name="wrap"
                  arguments[0]: Identifier[90,96] name="render"
                  arguments[1]: Identifier[98,103] name="props"
      body[1]: ExpressionStatement[111,187]
        expression: AssignmentExpression[111,186] operator="="
          left: MemberExpression[111,124]
            object: Identifier[111,118] name="exports"
            property: Identifier[119,124] name="again"
          right: FunctionExpression[127,186]
            params[0]: Identifier[137,143] name="render"
            params[1]: Identifier[145,150] name="props"
            body: BlockStatement[152,186]
              body: ReturnStatement[156,183]
                argument: CallExpression[163,182]
                  callee: Identifier[163,167] name="wrap"
                  arguments[0]: Identifier[168,174] name="render"
                  arguments[1]: Identifier[176,181] name="props"
      body[2]: VariableDeclaration[189,214] kind="var"
        declarations: VariableDeclarator[193,213]
          id: Identifier[193,196] name="lib"
          init: CallExpression[199,213]
            callee: Identifier[199,206] name="require"
            arguments: Literal[207,212] value="lib" raw="\"lib\""
      body[3]: VariableDeclaration[216,236] kind="var"
        declarations: VariableDeclarator[220,235]
          id: Identifier[220,227] name="enabled"
          init: Literal[230,235] value=false raw="false"
      body[4]: FunctionDeclaration[238,399]
        id: Identifier[247,251] name="wrap"
        params[0]: Identifier[252,258] name="render"
        params[1]: Identifier[260,265] name="props"
        body: BlockStatement[267,399]
          body[0]: IfStatement[271,306]
            test: UnaryExpression[275,283] prefix operator="!"
              argument: Identifier[276,283] name="enabled"
            consequent: ReturnStatement[285,306]
              argument: CallExpression[292,305]
                callee: Identifier[292,298] name="render"
                arguments: Identifier[299,304] name="props"
          body[1]: VariableDeclaration[309,337] kind="var"
            declarations: VariableDeclarator[313,336]
              id: Identifier[313,320] name="loading"
              init: MemberExpression[323,336]
                object: Identifier[323,328] name="props"
                property: Identifier[329,336] name="loading"
          body[2]: ReturnStatement[340,396]
            argument: FunctionExpression[347,395]
              body: BlockStatement[359,395]
                body: ReturnStatement[364,391]
                  argument: CallExpression[371,390]
                    callee: MemberExpression[371,381]
                      object: Identifier[371,374] name="lib"
                      property: Identifier[375,381] name="create"
                    arguments: Identifier[382,389] name="loading"
  body[1]: VariableDeclaration[402,425] kind="var"
    declarations: VariableDeclarator[406,424]
      id: Identifier[406,419] name="exportsObject"
      init: ObjectExpression[422,424]
  body[2]: ExpressionStatement[426,475]
    expression: CallExpression[426,474]
      callee: Identifier[426,430] name="load"
      arguments[0]: Identifier[431,444] name="exportsObject"
      arguments[1]: FunctionExpression[446,473]
        body: BlockStatement[458,473]
          body: ReturnStatement[461,471]
            argument: ObjectExpression[468,470]
  body[3]: ExpressionStatement[476,556]
    expression: CallExpression[476,555]
      callee: MemberExpression[476,487]
        object: Identifier[476,483] name="console"
        property: Identifier[484,487] name="log"
      arguments: CallExpression[488,554]
        callee: MemberExpression[488,505]
          object: Identifier[488,501] name="exportsObject"
          property: Identifier[502,505] name="run"
        arguments[0]: FunctionExpression[506,543]
          params: Identifier[516,521] name="props"
          body: BlockStatement[523,543]
            body: ReturnStatement[526,541]
              argument: MemberExpression[533,540]
                object: Identifier[533,538] name="props"
                property: Identifier[539,540] name="a"
        arguments[1]: ObjectExpression[545,553]
          properties: Property[547,551] kind="init"
            key: Identifier[547,548] name="a"
            value: Literal[550,551] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function load(exports, require) {
  exports.run =
    function(render, props) {
      return wrap(render, props);
    };
  exports.again =
    function(render, props) {
      return wrap(render, props);
    };
  var lib = require("lib");
  var enabled = false;
  function wrap(render, props) {
    if (!enabled) return render(props);
    var loading = props.loading;
    return function() {
      return lib.create(loading);
    };
  }
}
var exportsObject = {};
load(
  exportsObject,
  function() {
    return {};
  }
);
console.log(
  exportsObject.run(
    function(props) {
      return props.a;
    },
    { a: 1 }
  )
);
```

## prints {"mode":"minify"}: code

```
function load(exports,require){exports.run=function(render,props){return wrap(render,props)};exports.again=function(render,props){return wrap(render,props)};var lib=require("lib");var enabled=false;function wrap(render,props){if(!enabled)return render(props);var loading=props.loading;return function(){return lib.create(loading)}}}var exportsObject={};load(exportsObject,function(){return{}});console.log(exportsObject.run(function(props){return props.a},{a:1}));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function load(exports,require){exports.run=function(render,props){return wrap(render,props)},exports.again=function(render,props){return wrap(render,props)},require("lib");function wrap(render,props){return render(props)}}var exportsObject={};load(exportsObject,function(){return{}}),console.log(exportsObject.run(function(props){return props.a},{a:1}));
```

## prints {"mode":"copy"}: code

```
function load(exports, require) {
	exports.run = function (render, props) {
		return wrap(render, props);
	};
	exports.again = function (render, props) {
		return wrap(render, props);
	};
	var lib = require("lib");
	var enabled = false;
	function wrap(render, props) {
		if (!enabled) return render(props);
		var loading = props.loading;
		return function () {
			return lib.create(loading);
		};
	}
}
var exportsObject = {};
load(exportsObject, function () {
	return {};
});
console.log(exportsObject.run(function (props) {
	return props.a;
}, { a: 1 }));

```
