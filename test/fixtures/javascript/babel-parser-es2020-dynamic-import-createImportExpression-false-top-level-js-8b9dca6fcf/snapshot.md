## tokenizes: tokens

```
import[0,6] ([6,7] string[7,19|8,18]="testing.js" )[19,20] ;[20,21] const[23,28] name[29,33] =[34,35] string[36,43|37,42]="hello" ;[43,44] import[45,51] ([51,52] `[52,53] template[53,61] ${[61,63] name[63,67] }[67,68] template[68,71] `[71,72] )[72,73] ;[73,74] import[76,82] ([82,83] string[83,95|84,94]="testing.js" )[95,96] .[96,97] name[97,101] ([101,102] ([102,103] )[103,104] =>[105,107] {[108,109] }[109,110] )[110,111] ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: ImportExpression[0,20]
      source: Literal[7,19] value="testing.js" raw="'testing.js'"
  body[1]: VariableDeclaration[23,44] kind="const"
    declarations: VariableDeclarator[29,43]
      id: Identifier[29,33] name="test"
      init: Literal[36,43] value="hello" raw="'hello'"
  body[2]: ExpressionStatement[45,74]
    expression: ImportExpression[45,73]
      source: TemplateLiteral[52,72]
        quasis[0]: TemplateElement[53,61] value={"raw":"testing/","cooked":"testing/"}
        quasis[1]: TemplateElement[68,71] value={"raw":".js","cooked":".js"} tail
        expressions: Identifier[63,67] name="test"
  body[3]: ExpressionStatement[76,112]
    expression: CallExpression[76,111]
      callee: MemberExpression[76,101]
        object: ImportExpression[76,96]
          source: Literal[83,95] value="testing.js" raw="'testing.js'"
        property: Identifier[97,101] name="then"
      arguments: ArrowFunctionExpression[102,110]
        body: BlockStatement[108,110]
```

## prints {"mode":"beautify"}: code

```
import("testing.js");

const test = "hello";
import(`testing/${test}.js`);

import("testing.js").then(() => {});
```

## prints {"mode":"minify"}: code

```
import("testing.js");const test="hello";import(`testing/${test}.js`);import("testing.js").then(()=>{});
```

## prints {"mode":"copy"}: code

```
import('testing.js');

const test = 'hello';
import(`testing/${test}.js`);

import('testing.js').then(() => {});

```
