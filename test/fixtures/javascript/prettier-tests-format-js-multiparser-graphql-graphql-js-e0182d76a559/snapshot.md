## tokenizes: tokens

```
name[0,7] ([7,8] name[8,14] ,[14,15] `[16,17] template[17,176] `[176,177] )[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body: ExpressionStatement[0,178]
    expression: CallExpression[0,178]
      callee: Identifier[0,7] name="graphql"
      arguments[0]: Identifier[8,14] name="schema"
      arguments[1]: TemplateLiteral[16,177]
        quasis: TemplateElement[17,176] value={"raw":"\nmutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }","cooked":"\nmutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }"} tail
```

## prints {"mode":"beautify"}: code

```
graphql(
  schema,
  `\nmutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }`
);
```

## prints {"mode":"minify"}: code

```
graphql(schema,`\nmutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }`);
```

## prints {"mode":"copy"}: code

```
graphql(schema, `
mutation     MarkReadNotificationMutation(
    $input
    : MarkReadNotificationData!
  )
{ markReadNotification(data: $input ) { notification {seenState} } }`)

```
