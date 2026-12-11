## tokenizes: tokens

```
import[0,6] ([6,7] string[7,19|8,18]="./foo.json" ,[19,20] {[21,22] with[23,27] :[27,28] {[29,30] name[31,35] :[35,36] string[37,43|38,42]="json" }[44,45] }[46,47] )[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: ImportExpression[0,48]
      source: Literal[7,19] value="./foo.json" raw="\"./foo.json\""
      options: ObjectExpression[21,47]
        properties: Property[23,45] kind="init"
          key: Identifier[23,27] name="with"
          value: ObjectExpression[29,45]
            properties: Property[31,43] kind="init"
              key: Identifier[31,35] name="type"
              value: Literal[37,43] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import("./foo.json", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import("./foo.json",{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import("./foo.json", { with: { type: "json" } });

```
