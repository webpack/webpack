## tokenizes: tokens

```
import[0,6] ([6,7] string[7,19|8,18]="./foo.json" ,[19,20] {[21,22] name[23,29] :[29,30] {[31,32] name[33,37] :[37,38] string[39,45|40,44]="json" }[46,47] }[48,49] )[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: ImportExpression[0,50]
      source: Literal[7,19] value="./foo.json" raw="\"./foo.json\""
      options: ObjectExpression[21,49]
        properties: Property[23,47] kind="init"
          key: Identifier[23,29] name="assert"
          value: ObjectExpression[31,47]
            properties: Property[33,45] kind="init"
              key: Identifier[33,37] name="type"
              value: Literal[39,45] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import("./foo.json", { assert: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import("./foo.json",{assert:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import("./foo.json", { assert: { type: "json" } });

```
