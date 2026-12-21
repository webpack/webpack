## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,19|14,18]="json" ;[19,20] import[21,27] ([27,28] string[28,44|29,43]="./package.json" ,[44,45] {[46,47] with[48,52] :[52,53] {[54,55] name[56,60] }[61,62] }[63,64] )[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,10] name="type"
      init: Literal[13,19] value="json" raw="\"json\""
  body[1]: ExpressionStatement[21,66]
    expression: ImportExpression[21,65]
      source: Literal[28,44] value="./package.json" raw="\"./package.json\""
      options: ObjectExpression[46,64]
        properties: Property[48,62] kind="init"
          key: Identifier[48,52] name="with"
          value: ObjectExpression[54,62]
            properties: Property[56,60] shorthand kind="init"
              key: Identifier[56,60] name="type"
              value: Identifier[56,60] name="type"
```

## prints {"mode":"beautify"}: code

```
const type = "json";
import("./package.json", { with: { type: type } });
```

## prints {"mode":"minify"}: code

```
const type="json";import("./package.json",{with:{type:type}});
```

## prints {"mode":"copy"}: code

```
const type = "json"; import("./package.json", { with: { type } });
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    type [6,10] <- 6#1 56#1
shorthands: 56
```
