## tokenizes: tokens

```
import[0,6] .[6,7] name[7,13] ([13,14] string[14,17|15,16]="x" ,[17,18] {[19,20] with[21,25] :[25,26] {[27,28] name[29,33] :[33,34] string[35,40|36,39]="val" }[41,42] }[43,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: ImportExpression[0,45] phase="source"
      source: Literal[14,17] value="x" raw="\"x\""
      options: ObjectExpression[19,44]
        properties: Property[21,42] kind="init"
          key: Identifier[21,25] name="with"
          value: ObjectExpression[27,42]
            properties: Property[29,40] kind="init"
              key: Identifier[29,33] name="attr"
              value: Literal[35,40] value="val" raw="\"val\""
```

## prints {"mode":"beautify"}: code

```
import.source("x", { with: { attr: "val" } });
```

## prints {"mode":"minify"}: code

```
import.source("x",{with:{attr:"val"}});
```

## prints {"mode":"copy"}: code

```
import.source("x", { with: { attr: "val" } });

```
