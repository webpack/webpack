## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] ;[11,12] import[13,19] ([19,20] string[20,23|21,22]="x" )[23,24] ;[24,25] import[26,32] ([32,33] string[33,36|34,35]="x" ,[36,37] {[38,39] with[40,44] :[44,45] {[46,47] name[48,52] :[52,53] string[54,60|55,59]="json" }[61,62] }[63,64] )[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: MetaProperty[0,11]
      meta: Identifier[0,6] name="import"
      property: Identifier[7,11] name="meta"
  body[1]: ExpressionStatement[13,25]
    expression: ImportExpression[13,24]
      source: Literal[20,23] value="x" raw="'x'"
  body[2]: ExpressionStatement[26,66]
    expression: ImportExpression[26,65]
      source: Literal[33,36] value="x" raw="'x'"
      options: ObjectExpression[38,64]
        properties: Property[40,62] kind="init"
          key: Identifier[40,44] name="with"
          value: ObjectExpression[46,62]
            properties: Property[48,60] kind="init"
              key: Identifier[48,52] name="type"
              value: Literal[54,60] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
import.meta;
import("x");
import("x", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import.meta;import("x");import("x",{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import.meta; import('x'); import('x', { with: { type: 'json' } });
```
