## tokenizes: tokens

```
name[0,7] .[7,8] name[8,20] `[20,21] template[21,197] `[197,198] ;[198,199] end=200
```

## parses: tree

```
Program[0,200] sourceType="module"
  body: ExpressionStatement[0,199]
    expression: TaggedTemplateExpression[0,198]
      tag: MemberExpression[0,20]
        object: Identifier[0,7] name="graphql"
        property: Identifier[8,20] name="experimental"
      quasi: TemplateLiteral[20,198]
        quasis: TemplateElement[21,197] value={"raw":"\n  # required by createPaginationContainer\n  fragment MobileHomeDiffsSearchList_search on DifferentialRevisionSearch {\n    # required by createPaginationContainer\n    name\n  }\n","cooked":"\n  # required by createPaginationContainer\n  fragment MobileHomeDiffsSearchList_search on DifferentialRevisionSearch {\n    # required by createPaginationContainer\n    name\n  }\n"} tail
```

## prints {"mode":"beautify"}: code

```
graphql.experimental`
  # required by createPaginationContainer
  fragment MobileHomeDiffsSearchList_search on DifferentialRevisionSearch {
    # required by createPaginationContainer
    name
  }
`;
```

## prints {"mode":"copy"}: code

```
graphql.experimental`
  # required by createPaginationContainer
  fragment MobileHomeDiffsSearchList_search on DifferentialRevisionSearch {
    # required by createPaginationContainer
    name
  }
`;

```
