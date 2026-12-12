## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] name[7,17] }[17,18] template[18,33]="[\\S\\s]|(?:(?!" ${[33,35] comment[35,113|37,113|35,37]// comment[114,191|116,191|114,116]// comment[192,270|194,270|192,194]// comment[271,342|273,342|271,273]// name[343,350] .[350,351] name[351,356] ([356,357] [[357,358] name[358,362] ,[362,363] name[364,369] ][369,370] ,[370,371] string[372,374|373,373]="" ,[374,375] {[376,377] name[377,388] :[388,389] string[390,394|391,393]="or" }[394,395] )[395,396] .[396,397] name[397,403] }[403,404] template[404,407] ${[407,409] name[409,419] }[419,420] template[420,426] `[426,427] ;[427,428] `[430,431] template[431,432] ${[432,434] comment[434,441|436,439|434,436]/* name[441,442] comment[442,449|444,447|442,444]/* }[449,450] template[450,451] ${[451,453] comment[453,457|455,457|453,455]// name[458,459] comment[460,464|462,464|460,462]// }[465,466] template[466,466] `[466,467] ;[467,468] end=469
```

## parses: tree

```
Program[0,469] sourceType="module"
  body[0]: ExpressionStatement[0,428]
    expression: TemplateLiteral[0,427]
      quasis[0]: TemplateElement[1,5] value={"raw":"\n(?:","cooked":"\n(?:"}
      quasis[1]: TemplateElement[18,33] value={"raw":"[\\\\S\\\\s]|(?:(?!","cooked":"[\\S\\s]|(?:(?!"}
      quasis[2]: TemplateElement[404,407] value={"raw":")[^","cooked":")[^"}
      quasis[3]: TemplateElement[420,426] value={"raw":"])+)+\n","cooked":"])+)+\n"} tail
      expressions[0]: Identifier[7,17] name="escapeChar"
      expressions[1]: MemberExpression[343,403]
        object: CallExpression[343,396]
          callee: MemberExpression[343,356]
            object: Identifier[343,350] name="XRegExp"
            property: Identifier[351,356] name="union"
          arguments[0]: ArrayExpression[357,370]
            elements[0]: Identifier[358,362] name="left"
            elements[1]: Identifier[364,369] name="right"
          arguments[1]: Literal[372,374] raw="''"
          arguments[2]: ObjectExpression[376,395]
            properties: Property[377,394] kind="init"
              key: Identifier[377,388] name="conjunction"
              value: Literal[390,394] value="or" raw="'or'"
        property: Identifier[397,403] name="source"
      expressions[2]: Identifier[409,419] name="escapeChar"
  body[1]: ExpressionStatement[430,468]
    expression: TemplateLiteral[430,467]
      quasis[0]: TemplateElement[431,432] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[450,451] value={"raw":"e","cooked":"e"}
      quasis[2]: TemplateElement[466,466] value={"raw":"","cooked":""} tail
      expressions[0]: Identifier[441,442] name="c"
      expressions[1]: Identifier[458,459] name="g"
```

## prints {"mode":"beautify"}: code

```
`\n(?:${escapeChar}[\\S\\s]|(?:(?!${XRegExp.union(
  [left, right],
  "",
  { conjunction: "or" }
)
  .source})[^${escapeChar}])+)+\n`;
`a${c}e${g}`;
```

## prints {"mode":"minify"}: code

```
`\n(?:${escapeChar}[\\S\\s]|(?:(?!${XRegExp.union([left,right],"",{conjunction:"or"}).source})[^${escapeChar}])+)+\n`;`a${c}e${g}`;
```

## prints {"mode":"copy"}: code

```
`
(?:${escapeChar}[\\S\\s]|(?:(?!${// Using `XRegExp.union` safely rewrites backreferences in `left` and `right`.
// Intentionally not passing `basicFlags` to `XRegExp.union` since any syntax
// transformation resulting from those flags was already applied to `left` and
// `right` when they were passed through the XRegExp constructor above.
XRegExp.union([left, right], '', {conjunction: 'or'}).source})[^${escapeChar}])+)+
`;

`a${/* b */c/* d */}e${// f
g
// h
}`;

```
