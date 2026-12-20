## tokenizes: tokens

```
const[0,5] {[6,7] name[8,15] }[16,17] =[18,19] name[20,27] ([27,28] string[28,41|29,40]="react-relay" )[41,42] ;[42,43] name[45,52] `[52,53] template[53,214] `[214,215] ;[215,216] name[218,225] .[225,226] name[226,238] `[238,239] template[239,400] `[400,401] ;[401,402] end=403
```

## parses: tree

```
Program[0,403] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="const"
    declarations: VariableDeclarator[6,42]
      id: ObjectPattern[6,17]
        properties: Property[8,15] shorthand kind="init"
          key: Identifier[8,15] name="graphql"
          value: Identifier[8,15] name="graphql"
      init: CallExpression[20,42]
        callee: Identifier[20,27] name="require"
        arguments: Literal[28,41] value="react-relay" raw="\"react-relay\""
  body[1]: ExpressionStatement[45,216]
    expression: TaggedTemplateExpression[45,215]
      tag: Identifier[45,52] name="graphql"
      quasi: TemplateLiteral[52,215]
        quasis: TemplateElement[53,214] value={"raw":"\n mutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }\n","cooked":"\n mutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }\n"} tail
  body[2]: ExpressionStatement[218,402]
    expression: TaggedTemplateExpression[218,401]
      tag: MemberExpression[218,238]
        object: Identifier[218,225] name="graphql"
        property: Identifier[226,238] name="experimental"
      quasi: TemplateLiteral[238,401]
        quasis: TemplateElement[239,400] value={"raw":"\n mutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }\n","cooked":"\n mutation     MarkReadNotificationMutation(\n    $input\n    : MarkReadNotificationData!\n  )\n{ markReadNotification(data: $input ) { notification {seenState} } }\n"} tail
```

## prints {"mode":"beautify"}: code

```
const { graphql } = require("react-relay");

graphql`
 mutation     MarkReadNotificationMutation(
    $input
    : MarkReadNotificationData!
  )
{ markReadNotification(data: $input ) { notification {seenState} } }
`;

graphql.experimental`
 mutation     MarkReadNotificationMutation(
    $input
    : MarkReadNotificationData!
  )
{ markReadNotification(data: $input ) { notification {seenState} } }
`;
```

## prints {"mode":"minify"}: code

```
const{graphql}=require("react-relay");graphql`
 mutation     MarkReadNotificationMutation(
    $input
    : MarkReadNotificationData!
  )
{ markReadNotification(data: $input ) { notification {seenState} } }
`;graphql.experimental`
 mutation     MarkReadNotificationMutation(
    $input
    : MarkReadNotificationData!
  )
{ markReadNotification(data: $input ) { notification {seenState} } }
`;
```

## prints {"mode":"copy"}: code

```
const { graphql } = require("react-relay");

graphql`
 mutation     MarkReadNotificationMutation(
    $input
    : MarkReadNotificationData!
  )
{ markReadNotification(data: $input ) { notification {seenState} } }
`;

graphql.experimental`
 mutation     MarkReadNotificationMutation(
    $input
    : MarkReadNotificationData!
  )
{ markReadNotification(data: $input ) { notification {seenState} } }
`;

```
