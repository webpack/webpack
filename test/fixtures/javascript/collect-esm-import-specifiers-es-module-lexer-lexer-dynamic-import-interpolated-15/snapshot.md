## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,12] ${[12,14] name[14,15] }[15,16] template[16,19] `[19,20] ,[20,21] {[22,23] with[24,28] :[28,29] {[30,31] name[32,36] :[36,37] string[38,44|39,43]="json" }[45,46] }[47,48] )[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: ImportExpression[0,49]
      source: TemplateLiteral[7,20]
        quasis[0]: TemplateElement[8,12] value={"raw":"./p/","cooked":"./p/"}
        quasis[1]: TemplateElement[16,19] value={"raw":".js","cooked":".js"} tail
        expressions: Identifier[14,15] name="x"
      options: ObjectExpression[22,48]
        properties: Property[24,46] kind="init"
          key: Identifier[24,28] name="with"
          value: ObjectExpression[30,46]
            properties: Property[32,44] kind="init"
              key: Identifier[32,36] name="type"
              value: Literal[38,44] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import(`./p/${x}.js`, { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import(`./p/${x}.js`,{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
import(`./p/${x}.js`, { with: { type: "json" } })
```
