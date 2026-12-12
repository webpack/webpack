## tokenizes: tokens

```
import[0,6] ([6,7] string[7,82|8,81]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[82,83] import[84,90] ([90,91] comment[94,104|96,104|94,96]// string[107,182|108,181]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[183,184] import[185,191] .[191,192] name[192,196] .[196,197] name[197,204] ([204,205] string[205,280|206,279]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[280,281] ;[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: ExpressionStatement[0,83]
    expression: ImportExpression[0,83]
      source: Literal[7,82] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
  body[1]: ExpressionStatement[84,184]
    expression: ImportExpression[84,184]
      source: Literal[107,182] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
  body[2]: ExpressionStatement[185,282]
    expression: CallExpression[185,281]
      callee: MemberExpression[185,204]
        object: MetaProperty[185,196]
          meta: Identifier[185,191] name="import"
          property: Identifier[192,196] name="meta"
        property: Identifier[197,204] name="resolve"
      arguments: Literal[205,280] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
```

## prints {"mode":"beautify"}: code

```
import("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
import("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
import.meta.resolve(
  "./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
);
```

## prints {"mode":"minify"}: code

```
import("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");import("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");import.meta.resolve("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
```

## prints {"mode":"copy"}: code

```
import("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module")
import(
  // Comment
  "./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
)
import.meta.resolve("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");

```
