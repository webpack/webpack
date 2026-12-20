## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] regexp[3,7|4,6]=/\d/ .[7,8] name[8,12] ([12,13] string[13,16|14,15]="1" )[16,17] [[17,18] num[18,19] ][19,20] }[20,21] template[21,21] `[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: TemplateLiteral[0,22]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[21,21] value={"raw":"","cooked":""} tail
      expressions: MemberExpression[3,20] computed
        object: CallExpression[3,17]
          callee: MemberExpression[3,12]
            object: Literal[3,7] raw="/\\d/"
            property: Identifier[8,12] name="exec"
          arguments: Literal[13,16] value="1" raw="'1'"
        property: Literal[18,19] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
`${/\d/.exec("1")[0]}`;
```

## prints {"mode":"copy"}: code

```
`${/\d/.exec('1')[0]}`
```
