## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] =[15,16] name[17,22] .[22,23] name[23,38] ([38,39] comment[42,48|44,48|42,44]// {[51,52] name[57,66] :[66,67] {[68,69] name[76,81] :[81,82] ([83,84] {[84,85] name[85,98] ,[98,99] name[100,110] }[110,111] )[111,112] =>[113,115] name[116,121] .[121,122] name[122,124] `[124,125] template[125,212] ${[212,214] name[214,237] .[250,251] name[251,262] ([262,263] string[278,284|279,283]="node" ,[284,285] {[300,301] name[301,314] ,[314,315] name[316,326] }[326,327] ,[327,328] )[341,342] }[353,354] template[354,371] `[371,372] ,[372,373] }[378,379] ,[379,380] }[383,384] ,[384,385] )[386,387] ;[387,388] end=389
```

## parses: tree

```
Program[0,389] sourceType="module"
  body: ExpressionStatement[0,388]
    expression: AssignmentExpression[0,387] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,6] name="module"
        property: Identifier[7,14] name="exports"
      right: CallExpression[17,387]
        callee: MemberExpression[17,38]
          object: Identifier[17,22] name="Relay"
          property: Identifier[23,38] name="createContainer"
        arguments: ObjectExpression[51,384]
          properties: Property[57,379] kind="init"
            key: Identifier[57,66] name="fragments"
            value: ObjectExpression[68,379]
              properties: Property[76,372] kind="init"
                key: Identifier[76,81] name="nodes"
                value: ArrowFunctionExpression[83,372] expression
                  params: ObjectPattern[84,111]
                    properties[0]: Property[85,98] shorthand kind="init"
                      key: Identifier[85,98] name="solution_type"
                      value: Identifier[85,98] name="solution_type"
                    properties[1]: Property[100,110] shorthand kind="init"
                      key: Identifier[100,110] name="time_frame"
                      value: Identifier[100,110] name="time_frame"
                  body: TaggedTemplateExpression[116,372]
                    tag: MemberExpression[116,124]
                      object: Identifier[116,121] name="Relay"
                      property: Identifier[122,124] name="QL"
                    quasi: TemplateLiteral[124,372]
                      quasis[0]: TemplateElement[125,212] value={"raw":"\n        fragment on RelatedNode @relay(plural: true) {\n          __typename\n          ","cooked":"\n        fragment on RelatedNode @relay(plural: true) {\n          __typename\n          "}
                      quasis[1]: TemplateElement[354,371] value={"raw":"\n        }\n      ","cooked":"\n        }\n      "} tail
                      expressions: CallExpression[214,342]
                        callee: MemberExpression[214,262]
                          object: Identifier[214,237] name="OptimalSolutionsSection"
                          property: Identifier[251,262] name="getFragment"
                        arguments[0]: Literal[278,284] value="node" raw="'node'"
                        arguments[1]: ObjectExpression[300,327]
                          properties[0]: Property[301,314] shorthand kind="init"
                            key: Identifier[301,314] name="solution_type"
                            value: Identifier[301,314] name="solution_type"
                          properties[1]: Property[316,326] shorthand kind="init"
                            key: Identifier[316,326] name="time_frame"
                            value: Identifier[316,326] name="time_frame"
```

## prints {"mode":"beautify"}: code

```
module.exports =
  Relay.createContainer({
    fragments: {
      nodes: ({ solution_type, time_frame }) => Relay.QL`
        fragment on RelatedNode @relay(plural: true) {
          __typename
          ${OptimalSolutionsSection.getFragment("node", { solution_type: solution_type, time_frame: time_frame })}
        }
      `,
    },
  });
```

## prints {"mode":"minify"}: code

```
module.exports=Relay.createContainer({fragments:{nodes:({solution_type,time_frame})=>Relay.QL`
        fragment on RelatedNode @relay(plural: true) {
          __typename
          ${OptimalSolutionsSection.getFragment("node",{solution_type:solution_type,time_frame:time_frame})}
        }
      `}});
```

## prints {"mode":"copy"}: code

```
module.exports = Relay.createContainer(
  // ...
  {
    fragments: {
      nodes: ({solution_type, time_frame}) => Relay.QL`
        fragment on RelatedNode @relay(plural: true) {
          __typename
          ${OptimalSolutionsSection
            .getFragment(
              'node',
              {solution_type, time_frame},
            )
          }
        }
      `,
    },
  },
);

```
