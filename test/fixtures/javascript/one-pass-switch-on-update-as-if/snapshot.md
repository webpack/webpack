## tokenizes: tokens

```
comment[0,68|2,68|0,2]// comment[69,130|71,130|69,71]// var[131,134] name[135,136] =[137,138] num[139,140] ,[140,141] name[143,144] =[145,146] num[147,148] ;[148,149] switch[150,156] ([157,158] name[158,159] ++/--[159,161] )[161,162] {[163,164] case[166,170] name[171,172] :[172,173] var[176,179] name[180,181] =[182,183] name[184,185] ;[185,186] var[189,192] name[193,194] ;[194,195] break[198,203] ;[203,204] }[205,206] name[207,214] .[214,215] name[215,218] ([218,219] name[219,220] ,[220,221] name[222,223] ,[223,224] name[225,226] )[226,227] ;[227,228] function[229,237] name[238,242] ([242,243] name[243,244] )[244,245] {[246,247] switch[249,255] ([256,257] ++/--[257,259] name[259,260] )[260,261] {[262,263] case[266,270] num[271,272] :[272,273] return[277,283] string[284,289|285,288]="one" ;[289,290] }[292,293] return[295,301] string[302,309|303,308]="other" ;[309,310] }[311,312] name[313,320] .[320,321] name[321,324] ([324,325] name[325,329] ([329,330] num[330,331] )[331,332] ,[332,333] name[334,338] ([338,339] num[339,340] )[340,341] )[341,342] ;[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: VariableDeclaration[131,149] kind="var"
    declarations[0]: VariableDeclarator[135,140]
      id: Identifier[135,136] name="a"
      init: Literal[139,140] value=1 raw="1"
    declarations[1]: VariableDeclarator[143,148]
      id: Identifier[143,144] name="b"
      init: Literal[147,148] value=2 raw="2"
  body[1]: SwitchStatement[150,206]
    discriminant: UpdateExpression[158,161] operator="++"
      argument: Identifier[158,159] name="b"
    cases: SwitchCase[166,204]
      test: Identifier[171,172] name="b"
      consequent[0]: VariableDeclaration[176,186] kind="var"
        declarations: VariableDeclarator[180,185]
          id: Identifier[180,181] name="c"
          init: Identifier[184,185] name="a"
      consequent[1]: VariableDeclaration[189,195] kind="var"
        declarations: VariableDeclarator[193,194]
          id: Identifier[193,194] name="a"
      consequent[2]: BreakStatement[198,204]
  body[2]: ExpressionStatement[207,228]
    expression: CallExpression[207,227]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments[0]: Identifier[219,220] name="a"
      arguments[1]: Identifier[222,223] name="b"
      arguments[2]: Identifier[225,226] name="c"
  body[3]: FunctionDeclaration[229,312]
    id: Identifier[238,242] name="down"
    params: Identifier[243,244] name="n"
    body: BlockStatement[246,312]
      body[0]: SwitchStatement[249,293]
        discriminant: UpdateExpression[257,260] prefix operator="--"
          argument: Identifier[259,260] name="n"
        cases: SwitchCase[266,290]
          test: Literal[271,272] value=1 raw="1"
          consequent: ReturnStatement[277,290]
            argument: Literal[284,289] value="one" raw="\"one\""
      body[1]: ReturnStatement[295,310]
        argument: Literal[302,309] value="other" raw="\"other\""
  body[4]: ExpressionStatement[313,343]
    expression: CallExpression[313,342]
      callee: MemberExpression[313,324]
        object: Identifier[313,320] name="console"
        property: Identifier[321,324] name="log"
      arguments[0]: CallExpression[325,332]
        callee: Identifier[325,329] name="down"
        arguments: Literal[330,331] value=2 raw="2"
      arguments[1]: CallExpression[334,341]
        callee: Identifier[334,338] name="down"
        arguments: Literal[339,340] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
var a = 1, b = 2;
switch (b++) {
  case b:
    var c = a;
    var a;
    break;
}
console.log(a, b, c);
function down(n) {
  switch (--n) {
    case 1:
      return "one";
  }
  return "other";
}
console.log(down(2), down(5));
```

## prints {"mode":"minify"}: code

```
var a=1,b=2;switch(b++){case b:var c=a;var a;break}console.log(a,b,c);function down(n){switch(--n){case 1:return"one"}return"other"}console.log(down(2),down(5));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var b=2;if(b++===b)var c=1;console.log(1,b,c);function down(n){if(--n===1)return"one";return"other"}console.log(down(2),down(5));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=1,b=2;if(b++===b)var c=a;console.log(a,b,c);function down(n){if(--n===1)return"one";return"other"}console.log(down(2),down(5));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"switchReturnData"}}: code

```
var o=2;if(o++===o)var a=1;console.log(1,o,a);function c(n){return--n===1?"one":"other"}console.log(c(2),c(5));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"switchReturnData"}}: check

```
{"profiles":64,"actualScript":22,"actualModule":42,"recovered":true}
```

## prints {"mode":"copy"}: code

```
// A `switch` of one case testing an update prints as an `if`, which
// evaluates the update, then the test, as the `switch` does.
var a = 1,
	b = 2;
switch (b++) {
	case b:
		var c = a;
		var a;
		break;
}
console.log(a, b, c);
function down(n) {
	switch (--n) {
		case 1:
			return "one";
	}
	return "other";
}
console.log(down(2), down(5));

```
