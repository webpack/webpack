## tokenizes: tokens

```
import[0,6] ([6,7] string[7,15|8,14]="module" ,[15,16] {[17,18] with[19,23] :[23,24] {[25,26] name[27,31] :[31,32] string[33,39|34,38]="json" }[40,41] }[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: ImportExpression[0,44]
      source: Literal[7,15] value="module" raw="\"module\""
      options: ObjectExpression[17,43]
        properties: Property[19,41] kind="init"
          key: Identifier[19,23] name="with"
          value: ObjectExpression[25,41]
            properties: Property[27,39] kind="init"
              key: Identifier[27,31] name="type"
              value: Literal[33,39] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import("module", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import("module",{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import("module", { with: { type: "json" } });

```
