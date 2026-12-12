## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,23] =[24,25] {[26,27] name[29,32] name[33,36] ([36,37] )[37,38] {[39,40] name[43,46] .[46,47] name[47,51] ([51,52] string[52,57|53,56]="key" )[57,58] ;[58,59] return[62,68] function[69,77] ([78,79] )[79,80] {[81,82] return[86,92] this[93,97] ==/!=/===/!==[98,101] name[102,111] ||[112,114] this[115,119] ==/!=/===/!==[120,123] name[124,134] ?[135,136] string[137,146|138,145]="unbound" :[147,148] string[149,156|150,155]="bound" ;[156,157] }[160,161] ;[161,162] }[164,165] }[166,167] ;[167,168] function[169,177] name[178,187] ([187,188] name[188,194] )[194,195] {[196,197] var[199,202] name[203,208] =[209,210] name[211,217] .[217,218] name[218,221] ;[221,222] return[224,230] {[231,232] name[235,241] :[241,242] ([243,244] function[244,252] ([253,254] name[254,259] )[259,260] {[261,262] return[266,272] name[273,278] ||[279,281] string[282,291|283,290]="default" ;[291,292] }[295,296] )[296,297] ([297,298] name[298,303] )[303,304] }[306,307] ;[307,308] }[309,310] function[311,319] name[320,326] ([326,327] name[327,333] )[333,334] {[335,336] var[338,341] name[342,347] =[348,349] name[350,356] .[356,357] name[357,360] ;[360,361] return[363,369] ([370,371] function[371,379] ([380,381] name[381,386] )[386,387] {[388,389] return[392,398] name[399,404] ([404,405] )[405,406] ;[406,407] }[409,410] )[410,411] ([411,412] name[412,417] )[417,418] ;[418,419] }[420,421] function[422,430] name[431,436] ([436,437] name[437,443] )[443,444] {[445,446] var[448,451] name[452,457] =[458,459] name[460,466] .[466,467] name[467,470] ;[470,471] return[473,479] ([480,481] function[481,489] ([490,491] name[491,496] )[496,497] {[498,499] return[502,508] name[509,512] .[512,513] name[513,517] ([517,518] string[518,524|519,523]="body" )[524,525] +/-[526,527] typeof[528,534] name[535,540] ;[540,541] }[543,544] )[544,545] ([545,546] name[546,551] )[551,552] ;[552,553] }[554,555] name[556,563] .[563,564] name[564,567] ([567,568] typeof[568,574] name[575,584] ([584,585] name[585,590] )[590,591] .[591,592] name[592,598] ,[598,599] name[600,606] ([606,607] name[607,612] )[612,613] ,[613,614] name[615,620] ([620,621] name[621,626] )[626,627] ,[627,628] name[629,632] .[632,633] name[633,637] ([637,638] )[638,639] )[639,640] ;[640,641] end=642
```

## parses: tree

```
Program[0,642] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,168] kind="var"
    declarations: VariableDeclarator[18,167]
      id: Identifier[18,23] name="input"
      init: ObjectExpression[26,167]
        properties: Property[29,165] kind="get"
          key: Identifier[33,36] name="key"
          value: FunctionExpression[36,165]
            body: BlockStatement[39,165]
              body[0]: ExpressionStatement[43,59]
                expression: CallExpression[43,58]
                  callee: MemberExpression[43,51]
                    object: Identifier[43,46] name="log"
                    property: Identifier[47,51] name="push"
                  arguments: Literal[52,57] value="key" raw="\"key\""
              body[1]: ReturnStatement[62,162]
                argument: FunctionExpression[69,161]
                  body: BlockStatement[81,161]
                    body: ReturnStatement[86,157]
                      argument: ConditionalExpression[93,156]
                        test: LogicalExpression[93,134] operator="||"
                          left: BinaryExpression[93,111] operator="==="
                            left: ThisExpression[93,97]
                            right: Identifier[102,111] name="undefined"
                          right: BinaryExpression[115,134] operator="==="
                            left: ThisExpression[115,119]
                            right: Identifier[124,134] name="globalThis"
                        consequent: Literal[137,146] value="unbound" raw="\"unbound\""
                        alternate: Literal[149,156] value="bound" raw="\"bound\""
  body[2]: FunctionDeclaration[169,310]
    id: Identifier[178,187] name="defaulted"
    params: Identifier[188,194] name="source"
    body: BlockStatement[196,310]
      body[0]: VariableDeclaration[199,222] kind="var"
        declarations: VariableDeclarator[203,221]
          id: Identifier[203,208] name="value"
          init: MemberExpression[211,221]
            object: Identifier[211,217] name="source"
            property: Identifier[218,221] name="key"
      body[1]: ReturnStatement[224,308]
        argument: ObjectExpression[231,307]
          properties: Property[235,304] kind="init"
            key: Identifier[235,241] name="mapped"
            value: CallExpression[243,304]
              callee: FunctionExpression[244,296]
                params: Identifier[254,259] name="given"
                body: BlockStatement[261,296]
                  body: ReturnStatement[266,292]
                    argument: LogicalExpression[273,291] operator="||"
                      left: Identifier[273,278] name="given"
                      right: Literal[282,291] value="default" raw="\"default\""
              arguments: Identifier[298,303] name="value"
  body[3]: FunctionDeclaration[311,421]
    id: Identifier[320,326] name="called"
    params: Identifier[327,333] name="source"
    body: BlockStatement[335,421]
      body[0]: VariableDeclaration[338,361] kind="var"
        declarations: VariableDeclarator[342,360]
          id: Identifier[342,347] name="value"
          init: MemberExpression[350,360]
            object: Identifier[350,356] name="source"
            property: Identifier[357,360] name="key"
      body[1]: ReturnStatement[363,419]
        argument: CallExpression[370,418]
          callee: FunctionExpression[371,410]
            params: Identifier[381,386] name="given"
            body: BlockStatement[388,410]
              body: ReturnStatement[392,407]
                argument: CallExpression[399,406]
                  callee: Identifier[399,404] name="given"
          arguments: Identifier[412,417] name="value"
  body[4]: FunctionDeclaration[422,555]
    id: Identifier[431,436] name="after"
    params: Identifier[437,443] name="source"
    body: BlockStatement[445,555]
      body[0]: VariableDeclaration[448,471] kind="var"
        declarations: VariableDeclarator[452,470]
          id: Identifier[452,457] name="value"
          init: MemberExpression[460,470]
            object: Identifier[460,466] name="source"
            property: Identifier[467,470] name="key"
      body[1]: ReturnStatement[473,553]
        argument: CallExpression[480,552]
          callee: FunctionExpression[481,544]
            params: Identifier[491,496] name="given"
            body: BlockStatement[498,544]
              body: ReturnStatement[502,541]
                argument: BinaryExpression[509,540] operator="+"
                  left: CallExpression[509,525]
                    callee: MemberExpression[509,517]
                      object: Identifier[509,512] name="log"
                      property: Identifier[513,517] name="push"
                    arguments: Literal[518,524] value="body" raw="\"body\""
                  right: UnaryExpression[528,540] prefix operator="typeof"
                    argument: Identifier[535,540] name="given"
          arguments: Identifier[546,551] name="value"
  body[5]: ExpressionStatement[556,641]
    expression: CallExpression[556,640]
      callee: MemberExpression[556,567]
        object: Identifier[556,563] name="console"
        property: Identifier[564,567] name="log"
      arguments[0]: UnaryExpression[568,598] prefix operator="typeof"
        argument: MemberExpression[575,598]
          object: CallExpression[575,591]
            callee: Identifier[575,584] name="defaulted"
            arguments: Identifier[585,590] name="input"
          property: Identifier[592,598] name="mapped"
      arguments[1]: CallExpression[600,613]
        callee: Identifier[600,606] name="called"
        arguments: Identifier[607,612] name="input"
      arguments[2]: CallExpression[615,627]
        callee: Identifier[615,620] name="after"
        arguments: Identifier[621,626] name="input"
      arguments[3]: CallExpression[629,639]
        callee: MemberExpression[629,637]
          object: Identifier[629,632] name="log"
          property: Identifier[633,637] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var input =
  {
    get key() {
      log.push("key");
      return function() {
        return this === undefined || this === globalThis ? "unbound" : "bound";
      };
    }
  };
function defaulted(source) {
  var value = source.key;
  return {
    mapped: function(given) {
      return given || "default";
    }(value)
  };
}
function called(source) {
  var value = source.key;
  return function(given) {
    return given();
  }(value);
}
function after(source) {
  var value = source.key;
  return function(given) {
    return log.push("body") + typeof given;
  }(value);
}
console.log(
  typeof defaulted(input).mapped,
  called(input),
  after(input),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];var input={get key(){log.push("key");return function(){return this===undefined||this===globalThis?"unbound":"bound"}}};function defaulted(source){var value=source.key;return{mapped:function(given){return given||"default"}(value)}}function called(source){var value=source.key;return function(given){return given()}(value)}function after(source){var value=source.key;return function(given){return log.push("body")+typeof given}(value)}console.log(typeof defaulted(input).mapped,called(input),after(input),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],input={get key(){return log.push("key"),function(){return this===void 0||this===globalThis?"unbound":"bound"}}};function defaulted(source){return{mapped:source.key||"default"}}function called(source){var value=source.key;return value()}function after(source){var value=source.key;return log.push("body")+typeof value}console.log(typeof defaulted(input).mapped,called(input),after(input),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var input = {
	get key() {
		log.push("key");
		return function () {
			return this === undefined || this === globalThis ? "unbound" : "bound";
		};
	}
};
function defaulted(source) {
	var value = source.key;
	return {
		mapped: (function (given) {
			return given || "default";
		})(value)
	};
}
function called(source) {
	var value = source.key;
	return (function (given) {
		return given();
	})(value);
}
function after(source) {
	var value = source.key;
	return (function (given) {
		return log.push("body") + typeof given;
	})(value);
}
console.log(typeof defaulted(input).mapped, called(input), after(input), log.join());

```
