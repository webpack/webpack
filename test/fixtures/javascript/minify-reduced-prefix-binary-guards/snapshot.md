## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] name[20,25] )[25,26] {[27,28] name[30,37] .[37,38] name[38,41] ([41,42] string[42,50|43,49]="prefix" ,[50,51] name[52,57] )[57,58] ;[58,59] return[61,67] name[68,73] ;[73,74] }[75,76] if[77,79] ([80,81] name[81,91] ([91,92] string[92,95|93,94]="x" )[95,96] +/-[97,98] string[99,102|100,101]="!" )[102,103] name[104,111] .[111,112] name[112,115] ([115,116] string[116,122|117,121]="then" )[122,123] ;[123,124] name[125,132] .[132,133] name[133,136] ([136,137] ([139,140] function[140,148] ([149,150] )[150,151] {[152,153] name[156,163] .[163,164] name[164,167] ([167,168] string[168,175|169,174]="value" )[175,176] ;[176,177] return[180,186] num[187,188] ;[188,189] }[191,192] )[192,193] ([193,194] )[194,195] +/-[196,197] num[198,199] )[200,201] ;[201,202] try[203,206] {[207,208] string[210,212|211,211]="" +/-[213,214] ([217,218] function[218,226] ([227,228] )[228,229] {[230,231] name[235,242] .[242,243] name[243,246] ([246,247] string[247,254|248,253]="throw" )[254,255] ;[255,256] throw[260,265] string[266,272|267,271]="boom" ;[272,273] }[276,277] )[277,278] ([278,279] )[279,280] ;[280,281] }[282,283] catch[284,289] {[290,291] name[293,300] .[300,301] name[301,304] ([304,305] string[305,313|306,312]="caught" )[313,314] ;[314,315] }[316,317] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,19] name="truthValue"
    params: Identifier[20,25] name="value"
    body: BlockStatement[27,76]
      body[0]: ExpressionStatement[30,59]
        expression: CallExpression[30,58]
          callee: MemberExpression[30,41]
            object: Identifier[30,37] name="console"
            property: Identifier[38,41] name="log"
          arguments[0]: Literal[42,50] value="prefix" raw="\"prefix\""
          arguments[1]: Identifier[52,57] name="value"
      body[1]: ReturnStatement[61,74]
        argument: Identifier[68,73] name="value"
  body[1]: IfStatement[77,124]
    test: BinaryExpression[81,102] operator="+"
      left: CallExpression[81,96]
        callee: Identifier[81,91] name="truthValue"
        arguments: Literal[92,95] value="x" raw="\"x\""
      right: Literal[99,102] value="!" raw="\"!\""
    consequent: ExpressionStatement[104,124]
      expression: CallExpression[104,123]
        callee: MemberExpression[104,115]
          object: Identifier[104,111] name="console"
          property: Identifier[112,115] name="log"
        arguments: Literal[116,122] value="then" raw="\"then\""
  body[2]: ExpressionStatement[125,202]
    expression: CallExpression[125,201]
      callee: MemberExpression[125,136]
        object: Identifier[125,132] name="console"
        property: Identifier[133,136] name="log"
      arguments: BinaryExpression[139,199] operator="+"
        left: CallExpression[139,195]
          callee: FunctionExpression[140,192]
            body: BlockStatement[152,192]
              body[0]: ExpressionStatement[156,177]
                expression: CallExpression[156,176]
                  callee: MemberExpression[156,167]
                    object: Identifier[156,163] name="console"
                    property: Identifier[164,167] name="log"
                  arguments: Literal[168,175] value="value" raw="\"value\""
              body[1]: ReturnStatement[180,189]
                argument: Literal[187,188] value=3 raw="3"
        right: Literal[198,199] value=2 raw="2"
  body[3]: TryStatement[203,317]
    block: BlockStatement[207,283]
      body: ExpressionStatement[210,281]
        expression: BinaryExpression[210,280] operator="+"
          left: Literal[210,212] raw="\"\""
          right: CallExpression[217,280]
            callee: FunctionExpression[218,277]
              body: BlockStatement[230,277]
                body[0]: ExpressionStatement[235,256]
                  expression: CallExpression[235,255]
                    callee: MemberExpression[235,246]
                      object: Identifier[235,242] name="console"
                      property: Identifier[243,246] name="log"
                    arguments: Literal[247,254] value="throw" raw="\"throw\""
                body[1]: ThrowStatement[260,273]
                  argument: Literal[266,272] value="boom" raw="\"boom\""
    handler: CatchClause[284,317]
      body: BlockStatement[290,317]
        body: ExpressionStatement[293,315]
          expression: CallExpression[293,314]
            callee: MemberExpression[293,304]
              object: Identifier[293,300] name="console"
              property: Identifier[301,304] name="log"
            arguments: Literal[305,313] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
function truthValue(value) {
  console.log("prefix", value);
  return value;
}
if (truthValue("x") + "!") console.log("then");
console.log(
  function () {
      console.log("value");
      return 3;
    }() +
    2
);
try {
  "" +
    function () {
      console.log("throw");
      throw "boom";
    }();
} catch {
  console.log("caught");
}
```

## prints {"mode":"minify"}: code

```
function truthValue(value){console.log("prefix",value);return value}if(truthValue("x")+"!")console.log("then");console.log(function(){console.log("value");return 3}()+2);try{""+function(){console.log("throw");throw"boom"}()}catch{console.log("caught")}
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
function truthValue(value){return console.log("prefix",value),value}truthValue("x")+"",console.log("then"),console.log((console.log("value"),3)+2);try{""+function(){console.log("throw");throw"boom"}()}catch{console.log("caught")}
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":true}: code

```
function truthValue(o){return console.log("prefix",o),o}truthValue("x")+"",console.log("then"),console.log((console.log("value"),3)+2);try{""+function(){console.log("throw");throw"boom"}()}catch{console.log("caught")}
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
console.log("prefix","x"),console.log("then"),console.log((console.log("value"),3)+2);try{""+function(){console.log("throw");throw"boom"}()}catch{console.log("caught")}
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":true}: code

```
console.log("prefix","x"),console.log("then"),console.log((console.log("value"),3)+2);try{""+function(){console.log("throw");throw"boom"}()}catch{console.log("caught")}
```

## prints {"mode":"copy"}: code

```
function truthValue(value) {
	console.log("prefix", value);
	return value;
}
if (truthValue("x") + "!") console.log("then");
console.log(
	(function () {
		console.log("value");
		return 3;
	})() + 2
);
try {
	"" +
		(function () {
			console.log("throw");
			throw "boom";
		})();
} catch {
	console.log("caught");
}

```
