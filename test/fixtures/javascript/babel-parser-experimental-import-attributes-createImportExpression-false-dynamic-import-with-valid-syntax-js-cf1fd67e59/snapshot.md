## tokenizes: tokens

```
import[0,6] ([6,7] string[7,17|8,16]="foo.json" ,[17,18] {[19,20] with[21,25] :[25,26] {[27,28] name[29,33] :[33,34] string[35,41|36,40]="json" }[42,43] }[44,45] )[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: ImportExpression[0,46]
      source: Literal[7,17] value="foo.json" raw="\"foo.json\""
      options: ObjectExpression[19,45]
        properties: Property[21,43] kind="init"
          key: Identifier[21,25] name="with"
          value: ObjectExpression[27,43]
            properties: Property[29,41] kind="init"
              key: Identifier[29,33] name="type"
              value: Literal[35,41] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import("foo.json", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import("foo.json",{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import("foo.json", { with: { type: "json" } })

```
