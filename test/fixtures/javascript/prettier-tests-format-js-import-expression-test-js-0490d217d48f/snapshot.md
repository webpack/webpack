## tokenizes: tokens

```
import[0,6] ([6,7] string[7,18|8,17]="module.js" )[18,19] ;[19,20] import[21,27] ([27,28] string[28,39|29,38]="module.js" )[39,40] .[40,41] name[41,45] ([45,46] ([46,47] name[47,48] )[48,49] =>[50,52] name[53,54] )[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: ImportExpression[0,19]
      source: Literal[7,18] value="module.js" raw="\"module.js\""
  body[1]: ExpressionStatement[21,56]
    expression: CallExpression[21,55]
      callee: MemberExpression[21,45]
        object: ImportExpression[21,40]
          source: Literal[28,39] value="module.js" raw="\"module.js\""
        property: Identifier[41,45] name="then"
      arguments: ArrowFunctionExpression[46,54] expression
        params: Identifier[47,48] name="a"
        body: Identifier[53,54] name="a"
```

## prints {"mode":"beautify"}: code

```
import("module.js");
import("module.js").then((a) => a);
```

## prints {"mode":"minify"}: code

```
import("module.js");import("module.js").then(a=>a);
```

## prints {"mode":"copy"}: code

```
import("module.js");
import("module.js").then((a) => a);

```
