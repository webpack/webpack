## tokenizes: tokens

```
import[0,6] ([6,7] string[7,15|8,14]="foo.js" ,[15,16] )[16,17] ;[17,18] import[19,25] ([25,26] string[26,36|27,35]="foo.json" ,[36,37] {[38,39] with[40,44] :[44,45] {[46,47] name[48,52] :[52,53] string[54,60|55,59]="json" }[61,62] }[63,64] ,[64,65] )[65,66] ;[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: ImportExpression[0,17]
      source: Literal[7,15] value="foo.js" raw="\"foo.js\""
  body[1]: ExpressionStatement[19,67]
    expression: ImportExpression[19,66]
      source: Literal[26,36] value="foo.json" raw="\"foo.json\""
      options: ObjectExpression[38,64]
        properties: Property[40,62] kind="init"
          key: Identifier[40,44] name="with"
          value: ObjectExpression[46,62]
            properties: Property[48,60] kind="init"
              key: Identifier[48,52] name="type"
              value: Literal[54,60] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import("foo.js");
import("foo.json", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import("foo.js");import("foo.json",{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import("foo.js",);
import("foo.json", { with: { type: "json" } },);

```
