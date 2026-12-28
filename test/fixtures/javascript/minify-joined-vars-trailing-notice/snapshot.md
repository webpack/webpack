## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,23] =[24,25] name[26,33] .[33,34] name[34,37] ([37,38] string[38,61|39,60]="loading configuration" )[61,62] ;[62,63] function[64,72] name[73,77] ([77,78] name[78,83] )[83,84] {[85,86] return[88,94] [[95,96] name[96,101] ][101,102] ;[102,103] }[104,105] var[106,109] name[110,116] =[117,118] name[119,123] ([123,124] name[124,129] )[129,130] ;[130,131] comment[132,155|134,153|132,134]/* name[156,163] .[163,164] name[164,167] ([167,168] string[168,190|169,189]="configuration loaded" ,[190,191] name[192,197] ,[197,198] name[199,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,63] kind="var"
    declarations: VariableDeclarator[18,62]
      id: Identifier[18,23] name="first"
      init: CallExpression[26,62]
        callee: MemberExpression[26,37]
          object: Identifier[26,33] name="console"
          property: Identifier[34,37] name="log"
        arguments: Literal[38,61] value="loading configuration" raw="\"loading configuration\""
  body[2]: FunctionDeclaration[64,105]
    id: Identifier[73,77] name="wrap"
    params: Identifier[78,83] name="value"
    body: BlockStatement[85,105]
      body: ReturnStatement[88,103]
        argument: ArrayExpression[95,102]
          elements: Identifier[96,101] name="value"
  body[3]: VariableDeclaration[106,131] kind="var"
    declarations: VariableDeclarator[110,130]
      id: Identifier[110,116] name="second"
      init: CallExpression[119,130]
        callee: Identifier[119,123] name="wrap"
        arguments: Identifier[124,129] name="first"
  body[4]: ExpressionStatement[156,207]
    expression: CallExpression[156,206]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments[0]: Literal[168,190] value="configuration loaded" raw="\"configuration loaded\""
      arguments[1]: Identifier[192,197] name="first"
      arguments[2]: Identifier[199,205] name="second"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var first = console.log("loading configuration");
function wrap(value) {
  return [value];
}
var second = wrap(first);
console.log("configuration loaded", first, second);
```

## prints {"mode":"minify"}: code

```
"use strict";var first=console.log("loading configuration");function wrap(value){return[value]}var second=wrap(first);console.log("configuration loaded",first,second);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
"use strict";var first=console.log("loading configuration"),second=[first];
/*! keep this notice */
console.log("configuration loaded",first,second);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
"use strict";var first=console.log("loading configuration"),second=[first];
/*! keep this notice */
console.log("configuration loaded",first,second);
```

## prints {"mode":"copy"}: code

```
"use strict";
var first = console.log("loading configuration");
function wrap(value) {
	return [value];
}
var second = wrap(first);
/*! keep this notice */
console.log("configuration loaded", first, second);

```
