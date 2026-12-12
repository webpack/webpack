## tokenizes: tokens

```
name[0,7] ([7,8] name[8,14] ,[14,15] `[16,17] template[17,138] ${[138,140] name[140,149] .[149,150] name[150,153] }[153,154] template[154,155] `[155,156] )[156,157] const[159,164] name[165,203] =[204,205] name[206,213] ([213,214] name[214,220] ,[220,221] `[222,223] template[223,344] ${[344,346] name[346,355] .[355,356] name[356,359] }[359,360] template[360,361] `[361,362] )[362,363] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: ExpressionStatement[0,157]
    expression: CallExpression[0,157]
      callee: Identifier[0,7] name="graphql"
      arguments[0]: Identifier[8,14] name="schema"
      arguments[1]: TemplateLiteral[16,156]
        quasis[0]: TemplateElement[17,138] value={"raw":"\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n","cooked":"\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n"}
        quasis[1]: TemplateElement[154,155] value={"raw":"\n","cooked":"\n"} tail
        expressions: MemberExpression[140,153]
          object: Identifier[140,149] name="fragments"
          property: Identifier[150,153] name="all"
  body[1]: VariableDeclaration[159,363] kind="const"
    declarations: VariableDeclarator[165,363]
      id: Identifier[165,203] name="veryLongVariableNameToMakeTheLineBreak"
      init: CallExpression[206,363]
        callee: Identifier[206,213] name="graphql"
        arguments[0]: Identifier[214,220] name="schema"
        arguments[1]: TemplateLiteral[222,362]
          quasis[0]: TemplateElement[223,344] value={"raw":"\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n","cooked":"\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n"}
          quasis[1]: TemplateElement[360,361] value={"raw":"\n","cooked":"\n"} tail
          expressions: MemberExpression[346,359]
            object: Identifier[346,355] name="fragments"
            property: Identifier[356,359] name="all"
```

## prints {"mode":"beautify"}: code

```
graphql(
  schema,
  `\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n${fragments.all}\n`
);
const veryLongVariableNameToMakeTheLineBreak =
  graphql(
    schema,
    `\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n${fragments.all}\n`
  );
```

## prints {"mode":"minify"}: code

```
graphql(schema,`\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n${fragments.all}\n`);const veryLongVariableNameToMakeTheLineBreak=graphql(schema,`\nquery allPartsByManufacturerName($name: String!) {\n  allParts(filter:{manufacturer: {name: $name}}) {\n...    PartAll\n}}\n${fragments.all}\n`);
```

## prints {"mode":"copy"}: code

```
graphql(schema, `
query allPartsByManufacturerName($name: String!) {
  allParts(filter:{manufacturer: {name: $name}}) {
...    PartAll
}}
${fragments.all}
`)

const veryLongVariableNameToMakeTheLineBreak = graphql(schema, `
query allPartsByManufacturerName($name: String!) {
  allParts(filter:{manufacturer: {name: $name}}) {
...    PartAll
}}
${fragments.all}
`)

```
