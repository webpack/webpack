## tokenizes: tokens

```
name[0,7] `[7,8] template[8,70] `[70,71] ;[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ExpressionStatement[0,72]
    expression: TaggedTemplateExpression[0,71]
      tag: Identifier[0,7] name="graphql"
      quasi: TemplateLiteral[7,71]
        quasis: TemplateElement[8,70] value={"raw":"\n  fragment x on y {\n    z\n  }\n\n  fragment a on b {\n    c\n  }\n","cooked":"\n  fragment x on y {\n    z\n  }\n\n  fragment a on b {\n    c\n  }\n"} tail
```

## prints {"mode":"beautify"}: code

```
graphql`
  fragment x on y {
    z
  }

  fragment a on b {
    c
  }
`;
```

## prints {"mode":"copy"}: code

```
graphql`
  fragment x on y {
    z
  }

  fragment a on b {
    c
  }
`;

```
