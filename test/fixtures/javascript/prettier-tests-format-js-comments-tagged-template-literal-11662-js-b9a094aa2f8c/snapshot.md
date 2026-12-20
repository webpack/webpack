## tokenizes: tokens

```
name[0,3] comment[6,13|8,13|6,8]// comment[16,20|18,20|16,18]// comment[23,27|25,27|23,25]// comment[30,34|32,34|30,32]// comment[37,41|39,41|37,39]// comment[44,48|46,48|44,46]// `[51,52] template[52,53] `[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: TaggedTemplateExpression[0,54]
      tag: Identifier[0,3] name="foo"
      quasi: TemplateLiteral[51,54]
        quasis: TemplateElement[52,53] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
foo`x`;
```

## prints {"mode":"copy"}: code

```
foo
  // TEST
  // 1
  // 2
  // 3
  // 4
  // 5
  `x`

```
