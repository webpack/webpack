## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[8,14] :[14,15] name[16,23] `[23,24] template[24,165] `[165,166] ,[166,167] }[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body: ExpressionStatement[0,169]
    expression: AssignmentExpression[0,169] operator="="
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,169]
        properties: Property[8,166] kind="init"
          key: Identifier[8,14] name="viewer"
          value: TaggedTemplateExpression[16,166]
            tag: Identifier[16,23] name="graphql"
            quasi: TemplateLiteral[23,166]
              quasis: TemplateElement[24,165] value={"raw":"\n    fragment x on Viewer {\n      y(named: [\n        \"projects_feedback_ids\" # PROJECTS_FEEDBACK_IDS\n      ]) {\n        name\n      }\n    }\n  ","cooked":"\n    fragment x on Viewer {\n      y(named: [\n        \"projects_feedback_ids\" # PROJECTS_FEEDBACK_IDS\n      ]) {\n        name\n      }\n    }\n  "} tail
```

## prints {"mode":"beautify"}: code

```
a = {
  viewer: graphql`
    fragment x on Viewer {
      y(named: [
        "projects_feedback_ids" # PROJECTS_FEEDBACK_IDS
      ]) {
        name
      }
    }
  `,
};
```

## prints {"mode":"minify"}: code

```
a={viewer:graphql`
    fragment x on Viewer {
      y(named: [
        "projects_feedback_ids" # PROJECTS_FEEDBACK_IDS
      ]) {
        name
      }
    }
  `};
```

## prints {"mode":"copy"}: code

```
a = {
  viewer: graphql`
    fragment x on Viewer {
      y(named: [
        "projects_feedback_ids" # PROJECTS_FEEDBACK_IDS
      ]) {
        name
      }
    }
  `,
}

```
