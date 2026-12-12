## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,14] `[14,15] ,[15,16] {[17,18] with[19,23] :[23,24] {[25,26] name[27,31] :[31,32] string[33,39|34,38]="json" }[40,41] }[42,43] )[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: ImportExpression[0,44]
      source: TemplateLiteral[7,15]
        quasis: TemplateElement[8,14] value={"raw":"./x.js","cooked":"./x.js"} tail
      options: ObjectExpression[17,43]
        properties: Property[19,41] kind="init"
          key: Identifier[19,23] name="with"
          value: ObjectExpression[25,41]
            properties: Property[27,39] kind="init"
              key: Identifier[27,31] name="type"
              value: Literal[33,39] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
import(`./x.js`, { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import(`./x.js`,{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import(`./x.js`, { with: { type: 'json' } })
```
