## tokenizes: tokens

```
name[0,10] .[10,11] name[11,21] =[22,23] ([24,25] name[25,30] )[30,31] =>[32,34] {[35,36] return[38,44] string[45,53|46,52]="stirng" ==/!=/===/!==[54,57] typeof[58,64] name[65,70] .[70,71] name[71,78] &&[79,81] name[82,89] .[89,90] name[90,93] ([93,94] string[94,106|95,105]="unexpected" )[106,107] ;[107,108] }[109,110] ;[110,111] name[112,122] .[122,123] name[123,131] =[132,133] ([134,135] name[135,140] )[140,141] =>[142,144] {[145,146] return[148,154] string[155,163|156,162]="string" ==/!=/===/!==[164,167] typeof[168,174] name[175,180] .[180,181] name[181,188] &&[189,191] name[192,199] .[199,200] name[200,203] ([203,204] string[204,212|205,211]="string" )[212,213] ;[213,214] }[215,216] ;[216,217] const[218,223] name[224,229] =[230,231] {[232,233] name[235,238] name[239,246] ([246,247] )[247,248] {[249,250] name[253,260] .[260,261] name[261,264] ([264,265] string[265,273|266,272]="getter" )[273,274] ;[274,275] return[278,284] string[285,287|286,286]="" ;[287,288] }[290,291] }[292,293] ;[293,294] name[295,302] .[302,303] name[303,306] ([306,307] name[307,317] .[317,318] name[318,328] ([328,329] name[329,334] )[334,335] )[335,336] ;[336,337] name[338,348] .[348,349] name[349,357] ([357,358] name[358,363] )[363,364] ;[364,365] end=366
```

## parses: tree

```
Program[0,366] sourceType="module"
  body[0]: ExpressionStatement[0,111]
    expression: AssignmentExpression[0,110] operator="="
      left: MemberExpression[0,21]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,21] name="impossible"
      right: ArrowFunctionExpression[24,110]
        params: Identifier[25,30] name="value"
        body: BlockStatement[35,110]
          body: ReturnStatement[38,108]
            argument: LogicalExpression[45,107] operator="&&"
              left: BinaryExpression[45,78] operator="==="
                left: Literal[45,53] value="stirng" raw="\"stirng\""
                right: UnaryExpression[58,78] prefix operator="typeof"
                  argument: MemberExpression[65,78]
                    object: Identifier[65,70] name="value"
                    property: Identifier[71,78] name="content"
              right: CallExpression[82,107]
                callee: MemberExpression[82,93]
                  object: Identifier[82,89] name="console"
                  property: Identifier[90,93] name="log"
                arguments: Literal[94,106] value="unexpected" raw="\"unexpected\""
  body[1]: ExpressionStatement[112,217]
    expression: AssignmentExpression[112,216] operator="="
      left: MemberExpression[112,131]
        object: Identifier[112,122] name="globalThis"
        property: Identifier[123,131] name="possible"
      right: ArrowFunctionExpression[134,216]
        params: Identifier[135,140] name="value"
        body: BlockStatement[145,216]
          body: ReturnStatement[148,214]
            argument: LogicalExpression[155,213] operator="&&"
              left: BinaryExpression[155,188] operator="==="
                left: Literal[155,163] value="string" raw="\"string\""
                right: UnaryExpression[168,188] prefix operator="typeof"
                  argument: MemberExpression[175,188]
                    object: Identifier[175,180] name="value"
                    property: Identifier[181,188] name="content"
              right: CallExpression[192,213]
                callee: MemberExpression[192,203]
                  object: Identifier[192,199] name="console"
                  property: Identifier[200,203] name="log"
                arguments: Literal[204,212] value="string" raw="\"string\""
  body[2]: VariableDeclaration[218,294] kind="const"
    declarations: VariableDeclarator[224,293]
      id: Identifier[224,229] name="value"
      init: ObjectExpression[232,293]
        properties: Property[235,291] kind="get"
          key: Identifier[239,246] name="content"
          value: FunctionExpression[246,291]
            body: BlockStatement[249,291]
              body[0]: ExpressionStatement[253,275]
                expression: CallExpression[253,274]
                  callee: MemberExpression[253,264]
                    object: Identifier[253,260] name="console"
                    property: Identifier[261,264] name="log"
                  arguments: Literal[265,273] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[278,288]
                argument: Literal[285,287] raw="\"\""
  body[3]: ExpressionStatement[295,337]
    expression: CallExpression[295,336]
      callee: MemberExpression[295,306]
        object: Identifier[295,302] name="console"
        property: Identifier[303,306] name="log"
      arguments: CallExpression[307,335]
        callee: MemberExpression[307,328]
          object: Identifier[307,317] name="globalThis"
          property: Identifier[318,328] name="impossible"
        arguments: Identifier[329,334] name="value"
  body[4]: ExpressionStatement[338,365]
    expression: CallExpression[338,364]
      callee: MemberExpression[338,357]
        object: Identifier[338,348] name="globalThis"
        property: Identifier[349,357] name="possible"
      arguments: Identifier[358,363] name="value"
```

## prints {"mode":"beautify"}: code

```
globalThis.impossible =
  value => "stirng" === typeof value.content && console.log("unexpected");
globalThis.possible =
  value => "string" === typeof value.content && console.log("string");
const value =
  {
    get content() {
      console.log("getter");
      return "";
    }
  };
console.log(globalThis.impossible(value));
globalThis.possible(value);
```

## prints {"mode":"minify"}: code

```
globalThis.impossible=value=>"stirng"===typeof value.content&&console.log("unexpected");globalThis.possible=value=>"string"===typeof value.content&&console.log("string");const value={get content(){console.log("getter");return""}};console.log(globalThis.impossible(value));globalThis.possible(value);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
globalThis.impossible=value=>(value.content,!1),globalThis.possible=value=>"string"==typeof value.content&&console.log("string");const value={get content(){console.log("getter");return""}};console.log(globalThis.impossible(value)),globalThis.possible(value);
```

## prints {"mode":"copy"}: code

```
globalThis.impossible = (value) => {
	return "stirng" === typeof value.content && console.log("unexpected");
};
globalThis.possible = (value) => {
	return "string" === typeof value.content && console.log("string");
};
const value = {
	get content() {
		console.log("getter");
		return "";
	}
};
console.log(globalThis.impossible(value));
globalThis.possible(value);

```
