## tokenizes: tokens

```
name[0,13] [[13,14] name[14,24] ][24,25] =[26,27] name[28,40] ([40,41] `[41,42] template[42,42] ${[42,44] name[44,58] }[58,59] template[59,60] ${[60,62] name[62,72] }[72,73] template[73,78] `[78,79] ,[79,80] {[81,82] name[83,91] :[91,92] string[93,100|94,99]="utf-8" }[101,102] )[102,103] ;[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: ExpressionStatement[0,104]
    expression: AssignmentExpression[0,103] operator="="
      left: MemberExpression[0,25] computed
        object: Identifier[0,13] name="manifestCache"
        property: Identifier[14,24] name="templateId"
      right: CallExpression[28,103]
        callee: Identifier[28,40] name="readFileSync"
        arguments[0]: TemplateLiteral[41,79]
          quasis[0]: TemplateElement[42,42] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[59,60] value={"raw":"/","cooked":"/"}
          quasis[2]: TemplateElement[73,78] value={"raw":".json","cooked":".json"} tail
          expressions[0]: Identifier[44,58] name="MANIFESTS_PATH"
          expressions[1]: Identifier[62,72] name="templateId"
        arguments[1]: ObjectExpression[81,102]
          properties: Property[83,100] kind="init"
            key: Identifier[83,91] name="encoding"
            value: Literal[93,100] value="utf-8" raw="'utf-8'"
```

## prints {"mode":"beautify"}: code

```
manifestCache[templateId] =
  readFileSync(`${MANIFESTS_PATH}/${templateId}.json`, { encoding: "utf-8" });
```

## prints {"mode":"minify"}: code

```
manifestCache[templateId]=readFileSync(`${MANIFESTS_PATH}/${templateId}.json`,{encoding:"utf-8"});
```

## prints {"mode":"copy"}: code

```
manifestCache[templateId] = readFileSync(`${MANIFESTS_PATH}/${templateId}.json`, { encoding: 'utf-8' });

```
