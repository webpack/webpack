## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] var[30,33] name[34,46] ;[46,47] name[49,61] =[62,63] num[64,65] ;[65,66] name[68,80] =[81,82] name[83,88] ;[88,89] var[91,94] name[95,100] =[101,102] name[103,108] ;[108,109] function[111,119] name[120,125] ([125,126] name[126,128] ,[128,129] name[130,137] )[137,138] {[139,140] delete[143,149] name[150,157] .[157,158] name[158,163] ;[163,164] return[167,173] name[174,176] ([176,177] name[177,184] )[184,185] ;[185,186] }[188,189] name[191,201] .[201,202] name[202,206] =[207,208] function[209,217] ([218,219] name[219,221] ,[221,222] name[223,230] )[230,231] {[232,233] if[236,238] ([239,240] name[240,247] .[247,248] name[248,252] )[252,253] return[254,260] name[261,266] ([266,267] name[267,269] ,[269,270] name[271,278] )[278,279] ;[279,280] return[283,289] name[290,292] ([292,293] name[293,300] )[300,301] ;[301,302] }[304,305] ;[305,306] }[307,308] )[308,309] ([309,310] )[310,311] ;[311,312] name[313,316] .[316,317] name[317,321] ([321,322] name[324,334] .[334,335] name[335,339] ([339,340] function[343,351] ([352,353] name[353,360] )[360,361] {[362,363] return[367,373] string[374,381|375,380]="extra" in[382,384] name[385,392] ;[392,393] }[396,397] ,[397,398] {[401,402] name[403,407] :[407,408] true[409,413] ,[413,414] name[415,420] :[420,421] num[422,423] }[424,425] )[427,428] )[429,430] ;[430,431] name[432,439] .[439,440] name[440,443] ([443,444] name[444,447] .[447,448] name[448,452] ([452,453] )[453,454] )[454,455] ;[455,456] end=457
```

## parses: tree

```
Program[0,457] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[14,312]
    expression: CallExpression[14,311]
      callee: FunctionExpression[15,308]
        body: BlockStatement[27,308]
          body[0]: VariableDeclaration[30,47] kind="var"
            declarations: VariableDeclarator[34,46]
              id: Identifier[34,46] name="unusedExport"
          body[1]: ExpressionStatement[49,66]
            expression: AssignmentExpression[49,65] operator="="
              left: Identifier[49,61] name="unusedExport"
              right: Literal[64,65] value=1 raw="1"
          body[2]: ExpressionStatement[68,89]
            expression: AssignmentExpression[68,88] operator="="
              left: Identifier[68,80] name="unusedExport"
              right: Identifier[83,88] name="strip"
          body[3]: VariableDeclaration[91,109] kind="var"
            declarations: VariableDeclarator[95,108]
              id: Identifier[95,100] name="alias"
              init: Identifier[103,108] name="strip"
          body[4]: FunctionDeclaration[111,189]
            id: Identifier[120,125] name="strip"
            params[0]: Identifier[126,128] name="fn"
            params[1]: Identifier[130,137] name="options"
            body: BlockStatement[139,189]
              body[0]: ExpressionStatement[143,164]
                expression: UnaryExpression[143,163] prefix operator="delete"
                  argument: MemberExpression[150,163]
                    object: Identifier[150,157] name="options"
                    property: Identifier[158,163] name="extra"
              body[1]: ReturnStatement[167,186]
                argument: CallExpression[174,185]
                  callee: Identifier[174,176] name="fn"
                  arguments: Identifier[177,184] name="options"
          body[5]: ExpressionStatement[191,306]
            expression: AssignmentExpression[191,305] operator="="
              left: MemberExpression[191,206]
                object: Identifier[191,201] name="globalThis"
                property: Identifier[202,206] name="load"
              right: FunctionExpression[209,305]
                params[0]: Identifier[219,221] name="fn"
                params[1]: Identifier[223,230] name="options"
                body: BlockStatement[232,305]
                  body[0]: IfStatement[236,280]
                    test: MemberExpression[240,252]
                      object: Identifier[240,247] name="options"
                      property: Identifier[248,252] name="skip"
                    consequent: ReturnStatement[254,280]
                      argument: CallExpression[261,279]
                        callee: Identifier[261,266] name="strip"
                        arguments[0]: Identifier[267,269] name="fn"
                        arguments[1]: Identifier[271,278] name="options"
                  body[1]: ReturnStatement[283,302]
                    argument: CallExpression[290,301]
                      callee: Identifier[290,292] name="fn"
                      arguments: Identifier[293,300] name="options"
  body[2]: ExpressionStatement[313,431]
    expression: CallExpression[313,430]
      callee: MemberExpression[313,321]
        object: Identifier[313,316] name="log"
        property: Identifier[317,321] name="push"
      arguments: CallExpression[324,428]
        callee: MemberExpression[324,339]
          object: Identifier[324,334] name="globalThis"
          property: Identifier[335,339] name="load"
        arguments[0]: FunctionExpression[343,397]
          params: Identifier[353,360] name="options"
          body: BlockStatement[362,397]
            body: ReturnStatement[367,393]
              argument: BinaryExpression[374,392] operator="in"
                left: Literal[374,381] value="extra" raw="\"extra\""
                right: Identifier[385,392] name="options"
        arguments[1]: ObjectExpression[401,425]
          properties[0]: Property[403,413] kind="init"
            key: Identifier[403,407] name="skip"
            value: Literal[409,413] value=true raw="true"
          properties[1]: Property[415,423] kind="init"
            key: Identifier[415,420] name="extra"
            value: Literal[422,423] value=1 raw="1"
  body[3]: ExpressionStatement[432,456]
    expression: CallExpression[432,455]
      callee: MemberExpression[432,443]
        object: Identifier[432,439] name="console"
        property: Identifier[440,443] name="log"
      arguments: CallExpression[444,454]
        callee: MemberExpression[444,452]
          object: Identifier[444,447] name="log"
          property: Identifier[448,452] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
(
  function() {
    var unusedExport;
    unusedExport = 1;
    unusedExport = strip;
    var alias = strip;
    function strip(fn, options) {
      delete options.extra;
      return fn(options);
    }
    globalThis.load =
      function(fn, options) {
        if (options.skip) return strip(fn, options);
        return fn(options);
      };
  }
)();
log.push(
  globalThis.load(
    function(options) {
      return "extra" in options;
    },
    { skip: true, extra: 1 }
  )
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];(function(){var unusedExport;unusedExport=1;unusedExport=strip;var alias=strip;function strip(fn,options){delete options.extra;return fn(options)}globalThis.load=function(fn,options){if(options.skip)return strip(fn,options);return fn(options)}})();log.push(globalThis.load(function(options){return"extra"in options},{skip:true,extra:1}));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];!function(){function strip(fn,options){return delete options.extra,fn(options)}globalThis.load=function(fn,options){return options.skip?strip(fn,options):fn(options)}}(),log.push(globalThis.load(function(options){return"extra"in options},{skip:!0,extra:1})),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];!function(){function strip(fn,options){return delete options.extra,fn(options)}globalThis.load=function(fn,options){return options.skip?strip(fn,options):fn(options)}}(),log.push(globalThis.load(function(options){return`extra`in options},{skip:!0,extra:1})),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
(function () {
	var unusedExport;
	unusedExport = 1;
	unusedExport = strip;
	var alias = strip;
	function strip(fn, options) {
		delete options.extra;
		return fn(options);
	}
	globalThis.load = function (fn, options) {
		if (options.skip) return strip(fn, options);
		return fn(options);
	};
})();
log.push(
	globalThis.load(
		function (options) {
			return "extra" in options;
		},
		{ skip: true, extra: 1 }
	)
);
console.log(log.join());

```
