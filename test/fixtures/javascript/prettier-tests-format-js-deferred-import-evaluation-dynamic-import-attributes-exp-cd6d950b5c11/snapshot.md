## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] ([12,13] string[13,16|14,15]="x" ,[16,17] {[18,19] with[20,24] :[24,25] {[26,27] name[28,32] :[32,33] string[34,39|35,38]="val" }[40,41] }[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: ImportExpression[0,44] phase="defer"
      source: Literal[13,16] value="x" raw="\"x\""
      options: ObjectExpression[18,43]
        properties: Property[20,41] kind="init"
          key: Identifier[20,24] name="with"
          value: ObjectExpression[26,41]
            properties: Property[28,39] kind="init"
              key: Identifier[28,32] name="attr"
              value: Literal[34,39] value="val" raw="\"val\""
```

## prints {"mode":"beautify"}: code

```
import.defer("x", { with: { attr: "val" } });
```

## prints {"mode":"minify"}: code

```
import.defer("x",{with:{attr:"val"}});
```

## prints {"mode":"copy"}: code

```
import.defer("x", { with: { attr: "val" } });

```
