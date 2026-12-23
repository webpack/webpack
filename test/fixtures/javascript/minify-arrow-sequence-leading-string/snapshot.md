## tokenizes: tokens

```
comment[0,68|2,68|0,2]// var[69,72] name[73,79] =[80,81] ([82,83] name[83,88] )[88,89] =>[90,92] {[93,94] ;[95,96] string[97,109|98,108]="use strict" ;[109,110] name[111,118] .[118,119] name[119,122] ([122,123] name[123,128] )[128,129] ;[129,130] return[131,137] function[138,146] ([147,148] )[148,149] {[150,151] return[152,158] this[159,163] ==/!=/===/!==[164,167] name[168,177] ;[177,178] }[179,180] ([180,181] )[181,182] ;[182,183] }[184,185] ;[185,186] var[187,190] name[191,196] =[197,198] ([199,200] name[200,205] )[205,206] =>[207,209] {[210,211] ;[212,213] string[214,226|215,225]="use strict" ;[226,227] return[228,234] name[235,240] ;[240,241] }[242,243] ;[243,244] name[245,252] .[252,253] name[253,256] ([256,257] name[257,263] ([263,264] string[264,272|265,271]="called" )[272,273] ,[273,274] name[275,280] ([280,281] string[281,288|282,287]="alone" )[288,289] )[289,290] ;[290,291] end=292
```

## parses: tree

```
Program[0,292] sourceType="module"
  body[0]: VariableDeclaration[69,186] kind="var"
    declarations: VariableDeclarator[73,185]
      id: Identifier[73,79] name="called"
      init: ArrowFunctionExpression[82,185]
        params: Identifier[83,88] name="value"
        body: BlockStatement[93,185]
          body[0]: EmptyStatement[95,96]
          body[1]: ExpressionStatement[97,110]
            expression: Literal[97,109] value="use strict" raw="\"use strict\""
          body[2]: ExpressionStatement[111,130]
            expression: CallExpression[111,129]
              callee: MemberExpression[111,122]
                object: Identifier[111,118] name="console"
                property: Identifier[119,122] name="log"
              arguments: Identifier[123,128] name="value"
          body[3]: ReturnStatement[131,183]
            argument: CallExpression[138,182]
              callee: FunctionExpression[138,180]
                body: BlockStatement[150,180]
                  body: ReturnStatement[152,178]
                    argument: BinaryExpression[159,177] operator="==="
                      left: ThisExpression[159,163]
                      right: Identifier[168,177] name="undefined"
  body[1]: VariableDeclaration[187,244] kind="var"
    declarations: VariableDeclarator[191,243]
      id: Identifier[191,196] name="alone"
      init: ArrowFunctionExpression[199,243]
        params: Identifier[200,205] name="value"
        body: BlockStatement[210,243]
          body[0]: EmptyStatement[212,213]
          body[1]: ExpressionStatement[214,227]
            expression: Literal[214,226] value="use strict" raw="\"use strict\""
          body[2]: ReturnStatement[228,241]
            argument: Identifier[235,240] name="value"
  body[2]: ExpressionStatement[245,291]
    expression: CallExpression[245,290]
      callee: MemberExpression[245,256]
        object: Identifier[245,252] name="console"
        property: Identifier[253,256] name="log"
      arguments[0]: CallExpression[257,273]
        callee: Identifier[257,263] name="called"
        arguments: Literal[264,272] value="called" raw="\"called\""
      arguments[1]: CallExpression[275,289]
        callee: Identifier[275,280] name="alone"
        arguments: Literal[281,288] value="alone" raw="\"alone\""
```

## prints {"mode":"beautify"}: code

```
var called = (value) => {
  ;"use strict";
  console.log(value);
  return function () {
    return this === undefined;
  }();
};
var alone = (value) => {
  ;"use strict";
  return value;
};
console.log(called("called"), alone("alone"));
```

## prints {"mode":"minify"}: code

```
var called=value=>{;"use strict";console.log(value);return function(){return this===undefined}()};var alone=value=>{;"use strict";return value};console.log(called("called"),alone("alone"));
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
var called=value=>("use strict",console.log(value),function(){return this===void 0}()),alone=value=>("use strict",value);console.log(called("called"),alone("alone"));
```

## prints {"mode":"minify","compress":{"side_effects":false,"sequences":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
var called=value=>("use strict",console.log(value),function(){return this===void 0}()),alone=value=>("use strict",value);console.log(called("called"),alone("alone"));
```

## prints {"mode":"beautify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
var called = (value) => (
  "use strict",
  console.log(value),
  function () {
    return this === void 0;
  }()
),
alone = (value) => ("use strict", value);
console.log(called("called"), alone("alone"));
```

## prints {"mode":"minify","compress":{"side_effects":false,"ecma":5},"mangle":true,"module":false,"sourceType":"script","ecma":5}: code

```
var called=e=>("use strict",console.log(e),function(){return this===void 0}()),alone=e=>("use strict",e);console.log(called("called"),alone("alone"));
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script","format":{"semicolons":false}}: code

```
var called=value=>("use strict",console.log(value),function(){return this===void 0}()),alone=value=>("use strict",value)
console.log(called("called"),alone("alone"))

```

## prints {"mode":"copy"}: code

```
// Joined into the value an arrow returns, a string is no statement.
var called = (value) => { ; "use strict"; console.log(value); return function () { return this === undefined; }(); };
var alone = (value) => { ; "use strict"; return value; };
console.log(called("called"), alone("alone"));

```
