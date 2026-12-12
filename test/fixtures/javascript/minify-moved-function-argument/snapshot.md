## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,31] ([31,32] name[32,38] ,[38,39] name[40,43] ,[43,44] name[45,50] )[50,51] {[52,53] name[56,62] [[62,63] name[63,66] ][66,67] =[68,69] name[70,75] ;[75,76] }[78,79] function[81,89] name[90,94] ([94,95] name[95,101] ,[101,102] name[103,109] ,[109,110] name[111,115] )[115,116] {[117,118] name[121,125] .[125,126] name[126,133] ([133,134] function[134,142] ([143,144] name[144,147] )[147,148] {[149,150] name[154,160] ([160,161] name[161,167] ,[167,168] name[169,172] ,[172,173] name[174,180] [[180,181] name[181,184] ][184,185] )[185,186] ;[186,187] }[190,191] )[191,192] ;[192,193] return[196,202] name[203,209] ;[209,210] }[212,213] name[215,222] .[222,223] name[223,226] ([226,227] name[227,231] ([231,232] {[232,233] }[233,234] ,[234,235] {[236,237] name[238,239] :[239,240] num[241,242] ,[242,243] name[244,245] :[245,246] num[247,248] }[249,250] ,[250,251] [[252,253] string[253,256|254,255]="a" ,[256,257] string[258,261|259,260]="b" ][261,262] )[262,263] )[263,264] ;[264,265] }[266,267] )[267,268] ([268,269] )[269,270] ;[270,271] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body: ExpressionStatement[0,271]
    expression: CallExpression[0,270]
      callee: FunctionExpression[1,267]
        body: BlockStatement[13,267]
          body[0]: FunctionDeclaration[16,79]
            id: Identifier[25,31] name="assign"
            params[0]: Identifier[32,38] name="target"
            params[1]: Identifier[40,43] name="key"
            params[2]: Identifier[45,50] name="value"
            body: BlockStatement[52,79]
              body: ExpressionStatement[56,76]
                expression: AssignmentExpression[56,75] operator="="
                  left: MemberExpression[56,67] computed
                    object: Identifier[56,62] name="target"
                    property: Identifier[63,66] name="key"
                  right: Identifier[70,75] name="value"
          body[1]: FunctionDeclaration[81,213]
            id: Identifier[90,94] name="copy"
            params[0]: Identifier[95,101] name="target"
            params[1]: Identifier[103,109] name="source"
            params[2]: Identifier[111,115] name="keys"
            body: BlockStatement[117,213]
              body[0]: ExpressionStatement[121,193]
                expression: CallExpression[121,192]
                  callee: MemberExpression[121,133]
                    object: Identifier[121,125] name="keys"
                    property: Identifier[126,133] name="forEach"
                  arguments: FunctionExpression[134,191]
                    params: Identifier[144,147] name="key"
                    body: BlockStatement[149,191]
                      body: ExpressionStatement[154,187]
                        expression: CallExpression[154,186]
                          callee: Identifier[154,160] name="assign"
                          arguments[0]: Identifier[161,167] name="target"
                          arguments[1]: Identifier[169,172] name="key"
                          arguments[2]: MemberExpression[174,185] computed
                            object: Identifier[174,180] name="source"
                            property: Identifier[181,184] name="key"
              body[1]: ReturnStatement[196,210]
                argument: Identifier[203,209] name="target"
          body[2]: ExpressionStatement[215,265]
            expression: CallExpression[215,264]
              callee: MemberExpression[215,226]
                object: Identifier[215,222] name="console"
                property: Identifier[223,226] name="log"
              arguments: CallExpression[227,263]
                callee: Identifier[227,231] name="copy"
                arguments[0]: ObjectExpression[232,234]
                arguments[1]: ObjectExpression[236,250]
                  properties[0]: Property[238,242] kind="init"
                    key: Identifier[238,239] name="a"
                    value: Literal[241,242] value=1 raw="1"
                  properties[1]: Property[244,248] kind="init"
                    key: Identifier[244,245] name="b"
                    value: Literal[247,248] value=2 raw="2"
                arguments[2]: ArrayExpression[252,262]
                  elements[0]: Literal[253,256] value="a" raw="\"a\""
                  elements[1]: Literal[258,261] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function assign(target, key, value) {
      target[key] = value;
    }
    function copy(target, source, keys) {
      keys.forEach(
        function(key) {
          assign(target, key, source[key]);
        }
      );
      return target;
    }
    console.log(copy({}, { a: 1, b: 2 }, ["a", "b"]));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function assign(target,key,value){target[key]=value}function copy(target,source,keys){keys.forEach(function(key){assign(target,key,source[key])});return target}console.log(copy({},{a:1,b:2},["a","b"]))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(function(target,source){return["a","b"].forEach(function(key){target[key]=source[key]}),target}({},{a:1,b:2}));
```

## prints {"mode":"copy"}: code

```
(function () {
	function assign(target, key, value) {
		target[key] = value;
	}
	function copy(target, source, keys) {
		keys.forEach(function (key) {
			assign(target, key, source[key]);
		});
		return target;
	}
	console.log(copy({}, { a: 1, b: 2 }, ["a", "b"]));
})();

```
