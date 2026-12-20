## tokenizes: tokens

```
name[0,7] ([7,8] string[8,83|9,82]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[83,84] ;[84,85] name[86,93] .[93,94] name[94,101] ([101,102] string[102,177|103,176]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[177,178] ;[178,179] name[180,187] .[187,188] name[188,195] .[195,196] name[196,201] ([201,202] string[202,277|203,276]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: ExpressionStatement[0,85]
    expression: CallExpression[0,84]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,83] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
  body[1]: ExpressionStatement[86,179]
    expression: CallExpression[86,178]
      callee: MemberExpression[86,101]
        object: Identifier[86,93] name="require"
        property: Identifier[94,101] name="resolve"
      arguments: Literal[102,177] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
  body[2]: ExpressionStatement[180,279]
    expression: CallExpression[180,278]
      callee: MemberExpression[180,201]
        object: MemberExpression[180,195]
          object: Identifier[180,187] name="require"
          property: Identifier[188,195] name="resolve"
        property: Identifier[196,201] name="paths"
      arguments: Literal[202,277] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
```

## prints {"mode":"beautify"}: code

```
require(
  "./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
);
require.resolve(
  "./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
);
require.resolve.paths(
  "./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
);
```

## prints {"mode":"minify"}: code

```
require("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");require.resolve("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");require.resolve.paths("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
```

## prints {"mode":"copy"}: code

```
require("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
require.resolve("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
require.resolve.paths("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");

```
