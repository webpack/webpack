## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,19] ,[19,20] name[21,28] )[28,29] {[30,31] var[33,36] name[37,42] =[43,44] name[45,52] .[52,53] name[53,60] ,[60,61] name[64,71] =[72,73] name[74,79] ==/!=/===/!==[80,82] null[83,87] ?[88,89] num[90,91] :[92,93] name[94,99] ,[99,100] name[103,108] =[109,110] name[111,118] .[118,119] name[119,126] ,[126,127] name[130,137] =[138,139] name[140,145] ==/!=/===/!==[146,148] num[149,150] ?[151,152] num[153,154] :[155,156] name[157,162] ;[162,163] this[165,169] .[169,170] name[170,173] =[174,175] name[176,179] ;[179,180] this[182,186] .[186,187] name[187,194] =[195,196] name[197,204] ;[204,205] this[207,211] .[211,212] name[212,219] =[220,221] name[222,229] ;[229,230] }[231,232] var[233,236] name[237,243] =[244,245] new[246,249] name[250,256] ([256,257] string[257,260|258,259]="a" ,[260,261] {[262,263] name[264,271] :[271,272] null[273,277] ,[277,278] name[279,286] :[286,287] num[288,289] }[290,291] )[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] name[306,312] .[312,313] name[313,320] ,[320,321] name[322,328] .[328,329] name[329,336] )[336,337] ;[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: FunctionDeclaration[0,232]
    id: Identifier[9,15] name="Loader"
    params[0]: Identifier[16,19] name="src"
    params[1]: Identifier[21,28] name="options"
    body: BlockStatement[30,232]
      body[0]: VariableDeclaration[33,163] kind="var"
        declarations[0]: VariableDeclarator[37,60]
          id: Identifier[37,42] name="given"
          init: MemberExpression[45,60]
            object: Identifier[45,52] name="options"
            property: Identifier[53,60] name="timeout"
        declarations[1]: VariableDeclarator[64,99]
          id: Identifier[64,71] name="timeout"
          init: ConditionalExpression[74,99]
            test: BinaryExpression[74,87] operator="=="
              left: Identifier[74,79] name="given"
              right: Literal[83,87] raw="null"
            consequent: Literal[90,91] value=0 raw="0"
            alternate: Identifier[94,99] name="given"
        declarations[2]: VariableDeclarator[103,126]
          id: Identifier[103,108] name="loose"
          init: MemberExpression[111,126]
            object: Identifier[111,118] name="options"
            property: Identifier[119,126] name="retries"
        declarations[3]: VariableDeclarator[130,162]
          id: Identifier[130,137] name="retries"
          init: ConditionalExpression[140,162]
            test: BinaryExpression[140,150] operator="=="
              left: Identifier[140,145] name="loose"
              right: Literal[149,150] value=1 raw="1"
            consequent: Literal[153,154] value=0 raw="0"
            alternate: Identifier[157,162] name="loose"
      body[1]: ExpressionStatement[165,180]
        expression: AssignmentExpression[165,179] operator="="
          left: MemberExpression[165,173]
            object: ThisExpression[165,169]
            property: Identifier[170,173] name="src"
          right: Identifier[176,179] name="src"
      body[2]: ExpressionStatement[182,205]
        expression: AssignmentExpression[182,204] operator="="
          left: MemberExpression[182,194]
            object: ThisExpression[182,186]
            property: Identifier[187,194] name="timeout"
          right: Identifier[197,204] name="timeout"
      body[3]: ExpressionStatement[207,230]
        expression: AssignmentExpression[207,229] operator="="
          left: MemberExpression[207,219]
            object: ThisExpression[207,211]
            property: Identifier[212,219] name="retries"
          right: Identifier[222,229] name="retries"
  body[1]: VariableDeclaration[233,293] kind="var"
    declarations: VariableDeclarator[237,292]
      id: Identifier[237,243] name="loader"
      init: NewExpression[246,292]
        callee: Identifier[250,256] name="Loader"
        arguments[0]: Literal[257,260] value="a" raw="\"a\""
        arguments[1]: ObjectExpression[262,291]
          properties[0]: Property[264,277] kind="init"
            key: Identifier[264,271] name="timeout"
            value: Literal[273,277] raw="null"
          properties[1]: Property[279,289] kind="init"
            key: Identifier[279,286] name="retries"
            value: Literal[288,289] value=1 raw="1"
  body[2]: ExpressionStatement[294,338]
    expression: CallExpression[294,337]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments[0]: MemberExpression[306,320]
        object: Identifier[306,312] name="loader"
        property: Identifier[313,320] name="timeout"
      arguments[1]: MemberExpression[322,336]
        object: Identifier[322,328] name="loader"
        property: Identifier[329,336] name="retries"
```

## prints {"mode":"beautify"}: code

```
function Loader(src, options) {
  var given = options.timeout,
  timeout = given == null ? 0 : given,
  loose = options.retries,
  retries = loose == 1 ? 0 : loose;
  this.src = src;
  this.timeout = timeout;
  this.retries = retries;
}
var loader = new Loader("a", { timeout: null, retries: 1 });
console.log(loader.timeout, loader.retries);
```

## prints {"mode":"minify"}: code

```
function Loader(src,options){var given=options.timeout,timeout=given==null?0:given,loose=options.retries,retries=loose==1?0:loose;this.src=src;this.timeout=timeout;this.retries=retries}var loader=new Loader("a",{timeout:null,retries:1});console.log(loader.timeout,loader.retries);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function Loader(src,options){var given=options.timeout,loose=options.retries,retries=loose==1?0:loose;this.src=src,this.timeout=given==null?0:given,this.retries=retries}var loader=new Loader("a",{timeout:null,retries:1});console.log(loader.timeout,loader.retries);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function Loader(src,options){var given=options.timeout,loose=options.retries,retries=loose==1?0:loose;this.src=src,this.timeout=given??0,this.retries=retries}var loader=new Loader(`a`,{timeout:null,retries:1});console.log(loader.timeout,loader.retries);
```

## prints {"mode":"copy"}: code

```
function Loader(src, options) {
	var given = options.timeout,
		timeout = given == null ? 0 : given,
		loose = options.retries,
		retries = loose == 1 ? 0 : loose;
	this.src = src;
	this.timeout = timeout;
	this.retries = retries;
}
var loader = new Loader("a", { timeout: null, retries: 1 });
console.log(loader.timeout, loader.retries);

```
