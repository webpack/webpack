## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,28] ([28,29] function[29,37] ([37,38] )[38,39] {[39,40] string[40,52|41,51]="use strict" ;[52,53] return[53,59] this[60,64] }[64,65] )[65,66] ([66,67] )[67,68] ==/!=/===/!==[68,71] name[71,80] )[80,81] ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,82]
    expression: CallExpression[14,81]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: BinaryExpression[26,80] operator="==="
        left: CallExpression[26,68]
          callee: CallExpression[26,66]
            callee: Identifier[26,28] name="id"
            arguments: FunctionExpression[29,65]
              body: BlockStatement[39,65]
                body[0]: ExpressionStatement[40,53] directive="use strict"
                  expression: Literal[40,52] value="use strict" raw="\"use strict\""
                body[1]: ReturnStatement[53,64]
                  argument: ThisExpression[60,64]
        right: Identifier[71,80] name="undefined"
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
console.log(
  id(
      function() {
        "use strict";
        return this;
      }
    )() ===
    undefined
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(function(){"use strict";return this})()===undefined);
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
console.log(function(){"use strict";return this}()===void 0);
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(id(function(){"use strict";return this})()===undefined);

```
