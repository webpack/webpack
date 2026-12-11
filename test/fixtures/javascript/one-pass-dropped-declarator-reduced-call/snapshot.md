## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,148|76,148|74,76]// var[149,152] name[153,156] =[157,158] [[159,160] ][160,161] ;[161,162] ([163,164] function[164,172] ([173,174] name[174,178] )[178,179] {[180,181] var[183,186] name[187,193] =[194,195] name[196,200] ([200,201] string[201,206|202,205]="lib" )[206,207] ;[207,208] name[210,213] .[213,214] name[214,218] ([218,219] string[219,224|220,223]="ran" )[224,225] ;[225,226] }[227,228] )[228,229] ([229,230] function[230,238] ([239,240] )[240,241] {[242,243] return[245,251] {[252,253] }[253,254] ;[254,255] }[256,257] )[257,258] ;[258,259] function[260,268] name[269,274] ([274,275] name[275,279] )[279,280] {[281,282] var[284,287] name[288,294] =[295,296] name[297,301] ([301,302] string[302,307|303,306]="lib" )[307,308] ;[308,309] name[311,314] .[314,315] name[315,319] ([319,320] string[320,328|321,327]="set up" )[328,329] ;[329,330] }[331,332] name[333,338] ([338,339] function[339,347] ([348,349] )[349,350] {[351,352] return[354,360] [[361,362] ][362,363] ;[363,364] }[365,366] )[366,367] ;[367,368] ([369,370] function[370,378] ([379,380] name[380,384] )[384,385] {[386,387] var[389,392] name[393,397] =[398,399] name[400,404] ([404,405] string[405,410|406,409]="lib" )[410,411] ;[411,412] name[414,417] .[417,418] name[418,422] ([422,423] typeof[423,429] name[430,434] )[434,435] ;[435,436] }[437,438] )[438,439] ([439,440] function[440,448] ([449,450] )[450,451] {[452,453] return[455,461] {[462,463] }[463,464] ;[464,465] }[466,467] )[467,468] ;[468,469] name[470,477] .[477,478] name[478,481] ([481,482] name[482,485] .[485,486] name[486,490] ([490,491] )[491,492] )[492,493] ;[493,494] end=495
```

## parses: tree

```
Program[0,495] sourceType="module"
  body[0]: VariableDeclaration[149,162] kind="var"
    declarations: VariableDeclarator[153,161]
      id: Identifier[153,156] name="log"
      init: ArrayExpression[159,161]
  body[1]: ExpressionStatement[163,259]
    expression: CallExpression[163,258]
      callee: FunctionExpression[164,228]
        params: Identifier[174,178] name="load"
        body: BlockStatement[180,228]
          body[0]: VariableDeclaration[183,208] kind="var"
            declarations: VariableDeclarator[187,207]
              id: Identifier[187,193] name="unused"
              init: CallExpression[196,207]
                callee: Identifier[196,200] name="load"
                arguments: Literal[201,206] value="lib" raw="\"lib\""
          body[1]: ExpressionStatement[210,226]
            expression: CallExpression[210,225]
              callee: MemberExpression[210,218]
                object: Identifier[210,213] name="log"
                property: Identifier[214,218] name="push"
              arguments: Literal[219,224] value="ran" raw="\"ran\""
      arguments: FunctionExpression[230,257]
        body: BlockStatement[242,257]
          body: ReturnStatement[245,255]
            argument: ObjectExpression[252,254]
  body[2]: FunctionDeclaration[260,332]
    id: Identifier[269,274] name="setup"
    params: Identifier[275,279] name="load"
    body: BlockStatement[281,332]
      body[0]: VariableDeclaration[284,309] kind="var"
        declarations: VariableDeclarator[288,308]
          id: Identifier[288,294] name="unused"
          init: CallExpression[297,308]
            callee: Identifier[297,301] name="load"
            arguments: Literal[302,307] value="lib" raw="\"lib\""
      body[1]: ExpressionStatement[311,330]
        expression: CallExpression[311,329]
          callee: MemberExpression[311,319]
            object: Identifier[311,314] name="log"
            property: Identifier[315,319] name="push"
          arguments: Literal[320,328] value="set up" raw="\"set up\""
  body[3]: ExpressionStatement[333,368]
    expression: CallExpression[333,367]
      callee: Identifier[333,338] name="setup"
      arguments: FunctionExpression[339,366]
        body: BlockStatement[351,366]
          body: ReturnStatement[354,364]
            argument: ArrayExpression[361,363]
  body[4]: ExpressionStatement[369,469]
    expression: CallExpression[369,468]
      callee: FunctionExpression[370,438]
        params: Identifier[380,384] name="load"
        body: BlockStatement[386,438]
          body[0]: VariableDeclaration[389,412] kind="var"
            declarations: VariableDeclarator[393,411]
              id: Identifier[393,397] name="kept"
              init: CallExpression[400,411]
                callee: Identifier[400,404] name="load"
                arguments: Literal[405,410] value="lib" raw="\"lib\""
          body[1]: ExpressionStatement[414,436]
            expression: CallExpression[414,435]
              callee: MemberExpression[414,422]
                object: Identifier[414,417] name="log"
                property: Identifier[418,422] name="push"
              arguments: UnaryExpression[423,434] prefix operator="typeof"
                argument: Identifier[430,434] name="kept"
      arguments: FunctionExpression[440,467]
        body: BlockStatement[452,467]
          body: ReturnStatement[455,465]
            argument: ObjectExpression[462,464]
  body[5]: ExpressionStatement[470,494]
    expression: CallExpression[470,493]
      callee: MemberExpression[470,481]
        object: Identifier[470,477] name="console"
        property: Identifier[478,481] name="log"
      arguments: CallExpression[482,492]
        callee: MemberExpression[482,490]
          object: Identifier[482,485] name="log"
          property: Identifier[486,490] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
(
  function(load) {
    var unused = load("lib");
    log.push("ran");
  }
)(
  function() {
    return {};
  }
);
function setup(load) {
  var unused = load("lib");
  log.push("set up");
}
setup(
  function() {
    return [];
  }
);
(
  function(load) {
    var kept = load("lib");
    log.push(typeof kept);
  }
)(
  function() {
    return {};
  }
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];(function(load){var unused=load("lib");log.push("ran")})(function(){return{}});function setup(load){var unused=load("lib");log.push("set up")}setup(function(){return[]});(function(load){var kept=load("lib");log.push(typeof kept)})(function(){return{}});console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];log.push("ran"),log.push("set up");var kept={};log.push(typeof kept),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];log.push("ran");function setup(load){load("lib"),log.push("set up")}setup(function(){return[]}),function(){var kept={};log.push(typeof kept)}(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A declarator nothing reads, set to a call of a function passed for its
// parameter that prints as the literal it returns, leaves nothing behind.
var log = [];
(function (load) {
	var unused = load("lib");
	log.push("ran");
})(function () {
	return {};
});
function setup(load) {
	var unused = load("lib");
	log.push("set up");
}
setup(function () {
	return [];
});
(function (load) {
	var kept = load("lib");
	log.push(typeof kept);
})(function () {
	return {};
});
console.log(log.join());

```
