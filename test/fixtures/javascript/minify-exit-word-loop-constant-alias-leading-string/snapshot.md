## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,28] =[28,29] string[29,41|30,40]="use strict" ;[41,42] do[42,44] {[44,45] name[45,54] ;[54,55] name[55,59] ([59,60] string[60,70|61,69]="continue" )[70,71] ;[71,72] continue[72,80] }[80,81] while[81,86] ([86,87] false[87,92] )[92,93] ;[93,94] return[94,100] this[101,105] ==/!=/===/!==[105,108] name[108,117] }[117,118] function[118,126] name[127,131] ([131,132] name[132,137] )[137,138] {[138,139] name[139,146] .[146,147] name[147,150] ([150,151] name[151,156] )[156,157] }[157,158] name[158,165] .[165,166] name[166,169] ([169,170] name[170,171] ([171,172] )[172,173] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: FunctionDeclaration[0,118]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,118]
      body[0]: VariableDeclaration[13,42] kind="const"
        declarations: VariableDeclarator[19,41]
          id: Identifier[19,28] name="directive"
          init: Literal[29,41] value="use strict" raw="\"use strict\""
      body[1]: DoWhileStatement[42,94]
        body: BlockStatement[44,81]
          body[0]: ExpressionStatement[45,55]
            expression: Identifier[45,54] name="directive"
          body[1]: ExpressionStatement[55,72]
            expression: CallExpression[55,71]
              callee: Identifier[55,59] name="mark"
              arguments: Literal[60,70] value="continue" raw="\"continue\""
          body[2]: ContinueStatement[72,80]
        test: Literal[87,92] value=false raw="false"
      body[2]: ReturnStatement[94,117]
        argument: BinaryExpression[101,117] operator="==="
          left: ThisExpression[101,105]
          right: Identifier[108,117] name="undefined"
  body[1]: FunctionDeclaration[118,158]
    id: Identifier[127,131] name="mark"
    params: Identifier[132,137] name="value"
    body: BlockStatement[138,158]
      body: ExpressionStatement[139,157]
        expression: CallExpression[139,157]
          callee: MemberExpression[139,150]
            object: Identifier[139,146] name="console"
            property: Identifier[147,150] name="log"
          arguments: Identifier[151,156] name="value"
  body[2]: ExpressionStatement[158,175]
    expression: CallExpression[158,174]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments: CallExpression[170,173]
        callee: Identifier[170,171] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const directive = "use strict";
  do {
    directive;
    mark("continue");
    continue;
  } while (false);
  return this === undefined;
}
function mark(value) {
  console.log(value);
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){const directive="use strict";do{directive;mark("continue");continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"minify","ecma":5,"compress":{"side_effects":false,"ecma":5},"mangle":false,"module":false,"sourceType":"script"}: code

```
function f(){let directive="use strict";do{directive,mark("continue")}while(0);return this===void 0}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){const directive="use strict";do{directive;mark("continue");continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());

```
