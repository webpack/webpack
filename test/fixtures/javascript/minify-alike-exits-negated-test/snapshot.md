## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,23] =[24,25] {[26,27] name[29,32] name[33,38] ([38,39] )[39,40] {[41,42] name[45,48] .[48,49] name[49,53] ([53,54] string[54,61|55,60]="error" )[61,62] ;[62,63] }[65,66] ,[66,67] name[69,72] name[73,82] ([82,83] )[83,84] {[85,86] name[89,92] .[92,93] name[93,97] ([97,98] string[98,109|99,108]="pastDelay" )[109,110] ;[110,111] return[114,120] name[121,124] .[124,125] name[125,131] </>/<=/>=[132,133] num[134,135] ;[135,136] }[138,139] }[140,141] ;[141,142] var[143,146] name[147,154] =[155,156] {[157,158] name[160,167] :[167,168] function[169,177] ([178,179] name[179,182] )[182,183] {[184,185] var[188,191] name[192,197] =[198,199] name[200,203] .[203,204] name[204,209] ,[209,210] name[214,223] =[224,225] name[226,229] .[229,230] name[230,239] ;[239,240] if[243,245] ([246,247] !/~[247,248] name[248,257] )[257,258] return[259,265] null[266,270] ;[270,271] return[274,280] null[281,285] ;[285,286] }[288,289] }[290,291] ;[291,292] function[293,301] name[302,309] ([309,310] name[310,314] ,[314,315] name[316,321] )[321,322] {[323,324] if[326,328] ([329,330] !/~[330,331] ([331,332] name[332,336] ([336,337] )[337,338] ,[338,339] name[340,345] ([345,346] )[346,347] )[347,348] )[348,349] return[350,356] num[357,358] ;[358,359] return[361,367] num[368,369] ;[369,370] }[371,372] name[373,380] .[380,381] name[381,384] ([384,385] name[387,394] .[394,395] name[395,402] ([402,403] name[403,408] )[408,409] ,[409,410] name[412,419] ([419,420] function[423,431] ([432,433] )[433,434] {[435,436] name[440,443] .[443,444] name[444,448] ([448,449] string[449,455|450,454]="read" )[455,456] ;[456,457] }[460,461] ,[461,462] function[465,473] ([474,475] )[475,476] {[477,478] name[482,485] .[485,486] name[486,490] ([490,491] string[491,498|492,497]="other" )[498,499] ;[499,500] }[503,504] )[506,507] ,[507,508] name[510,513] .[513,514] name[514,518] ([518,519] )[519,520] )[521,522] ;[522,523] end=524
```

## parses: tree

```
Program[0,524] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,142] kind="var"
    declarations: VariableDeclarator[18,141]
      id: Identifier[18,23] name="props"
      init: ObjectExpression[26,141]
        properties[0]: Property[29,66] kind="get"
          key: Identifier[33,38] name="error"
          value: FunctionExpression[38,66]
            body: BlockStatement[41,66]
              body: ExpressionStatement[45,63]
                expression: CallExpression[45,62]
                  callee: MemberExpression[45,53]
                    object: Identifier[45,48] name="log"
                    property: Identifier[49,53] name="push"
                  arguments: Literal[54,61] value="error" raw="\"error\""
        properties[1]: Property[69,139] kind="get"
          key: Identifier[73,82] name="pastDelay"
          value: FunctionExpression[82,139]
            body: BlockStatement[85,139]
              body[0]: ExpressionStatement[89,111]
                expression: CallExpression[89,110]
                  callee: MemberExpression[89,97]
                    object: Identifier[89,92] name="log"
                    property: Identifier[93,97] name="push"
                  arguments: Literal[98,109] value="pastDelay" raw="\"pastDelay\""
              body[1]: ReturnStatement[114,136]
                argument: BinaryExpression[121,135] operator=">"
                  left: MemberExpression[121,131]
                    object: Identifier[121,124] name="log"
                    property: Identifier[125,131] name="length"
                  right: Literal[134,135] value=5 raw="5"
  body[2]: VariableDeclaration[143,292] kind="var"
    declarations: VariableDeclarator[147,291]
      id: Identifier[147,154] name="options"
      init: ObjectExpression[157,291]
        properties: Property[160,289] kind="init"
          key: Identifier[160,167] name="loading"
          value: FunctionExpression[169,289]
            params: Identifier[179,182] name="ref"
            body: BlockStatement[184,289]
              body[0]: VariableDeclaration[188,240] kind="var"
                declarations[0]: VariableDeclarator[192,209]
                  id: Identifier[192,197] name="error"
                  init: MemberExpression[200,209]
                    object: Identifier[200,203] name="ref"
                    property: Identifier[204,209] name="error"
                declarations[1]: VariableDeclarator[214,239]
                  id: Identifier[214,223] name="pastDelay"
                  init: MemberExpression[226,239]
                    object: Identifier[226,229] name="ref"
                    property: Identifier[230,239] name="pastDelay"
              body[1]: IfStatement[243,271]
                test: UnaryExpression[247,257] prefix operator="!"
                  argument: Identifier[248,257] name="pastDelay"
                consequent: ReturnStatement[259,271]
                  argument: Literal[266,270] raw="null"
              body[2]: ReturnStatement[274,286]
                argument: Literal[281,285] raw="null"
  body[3]: FunctionDeclaration[293,372]
    id: Identifier[302,309] name="grouped"
    params[0]: Identifier[310,314] name="read"
    params[1]: Identifier[316,321] name="other"
    body: BlockStatement[323,372]
      body[0]: IfStatement[326,359]
        test: UnaryExpression[330,348] prefix operator="!"
          argument: SequenceExpression[332,347]
            expressions[0]: CallExpression[332,338]
              callee: Identifier[332,336] name="read"
            expressions[1]: CallExpression[340,347]
              callee: Identifier[340,345] name="other"
        consequent: ReturnStatement[350,359]
          argument: Literal[357,358] value=1 raw="1"
      body[1]: ReturnStatement[361,370]
        argument: Literal[368,369] value=1 raw="1"
  body[4]: ExpressionStatement[373,523]
    expression: CallExpression[373,522]
      callee: MemberExpression[373,384]
        object: Identifier[373,380] name="console"
        property: Identifier[381,384] name="log"
      arguments[0]: CallExpression[387,409]
        callee: MemberExpression[387,402]
          object: Identifier[387,394] name="options"
          property: Identifier[395,402] name="loading"
        arguments: Identifier[403,408] name="props"
      arguments[1]: CallExpression[412,507]
        callee: Identifier[412,419] name="grouped"
        arguments[0]: FunctionExpression[423,461]
          body: BlockStatement[435,461]
            body: ExpressionStatement[440,457]
              expression: CallExpression[440,456]
                callee: MemberExpression[440,448]
                  object: Identifier[440,443] name="log"
                  property: Identifier[444,448] name="push"
                arguments: Literal[449,455] value="read" raw="\"read\""
        arguments[1]: FunctionExpression[465,504]
          body: BlockStatement[477,504]
            body: ExpressionStatement[482,500]
              expression: CallExpression[482,499]
                callee: MemberExpression[482,490]
                  object: Identifier[482,485] name="log"
                  property: Identifier[486,490] name="push"
                arguments: Literal[491,498] value="other" raw="\"other\""
      arguments[2]: CallExpression[510,520]
        callee: MemberExpression[510,518]
          object: Identifier[510,513] name="log"
          property: Identifier[514,518] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var props =
  {
    get error() {
      log.push("error");
    },
    get pastDelay() {
      log.push("pastDelay");
      return log.length > 5;
    }
  };
var options =
  {
    loading: function(ref) {
      var error = ref.error, pastDelay = ref.pastDelay;
      if (!pastDelay) return null;
      return null;
    }
  };
function grouped(read, other) {
  if (!(read(), other())) return 1;
  return 1;
}
console.log(
  options.loading(props),
  grouped(
    function() {
      log.push("read");
    },
    function() {
      log.push("other");
    }
  ),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];var props={get error(){log.push("error")},get pastDelay(){log.push("pastDelay");return log.length>5}};var options={loading:function(ref){var error=ref.error,pastDelay=ref.pastDelay;if(!pastDelay)return null;return null}};function grouped(read,other){if(!(read(),other()))return 1;return 1}console.log(options.loading(props),grouped(function(){log.push("read")},function(){log.push("other")}),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],props={get error(){log.push("error")},get pastDelay(){return log.push("pastDelay"),log.length>5}},options={loading:function(ref){ref.error;return!ref.pastDelay,null}};function grouped(read,other){return!(read(),other()),1}console.log(options.loading(props),grouped(function(){log.push("read")},function(){log.push("other")}),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var props = {
	get error() {
		log.push("error");
	},
	get pastDelay() {
		log.push("pastDelay");
		return log.length > 5;
	}
};
var options = {
	loading: function (ref) {
		var error = ref.error,
			pastDelay = ref.pastDelay;
		if (!pastDelay) return null;
		return null;
	}
};
function grouped(read, other) {
	if (!(read(), other())) return 1;
	return 1;
}
console.log(
	options.loading(props),
	grouped(
		function () {
			log.push("read");
		},
		function () {
			log.push("other");
		}
	),
	log.join()
);

```
