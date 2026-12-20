## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] comment[6,16|8,16|6,8]// }[17,18] template[18,20] ${[20,22] name[22,23] comment[24,37|26,35|24,26]/* }[37,38] template[38,40] ${[40,42] comment[42,55|44,53|42,44]/* name[56,57] comment[58,71|60,69|58,60]/* }[71,72] template[72,74] ${[74,76] comment[76,86|78,86|76,78]// name[87,88] comment[89,98|91,98|89,91]// }[99,100] template[100,102] `[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body: ExpressionStatement[0,103]
    expression: TemplateLiteral[0,103]
      quasis[0]: TemplateElement[1,2] value={"raw":"\n","cooked":"\n"}
      quasis[1]: TemplateElement[18,20] value={"raw":"\n\n","cooked":"\n\n"}
      quasis[2]: TemplateElement[38,40] value={"raw":"\n\n","cooked":"\n\n"}
      quasis[3]: TemplateElement[72,74] value={"raw":"\n\n","cooked":"\n\n"}
      quasis[4]: TemplateElement[100,102] value={"raw":";\n","cooked":";\n"} tail
      expressions[0]: Identifier[4,5] name="a"
      expressions[1]: Identifier[22,23] name="b"
      expressions[2]: Identifier[56,57] name="c"
      expressions[3]: Identifier[87,88] name="d"
```

## prints {"mode":"beautify"}: code

```
`
${a}

${b}

${c}

${d};
`;
```

## prints {"mode":"copy"}: code

```
`
${a // comment
}

${b /* comment */}

${/* comment */ c /* comment */}

${// comment
d //comment
};
`

```

## prints {"mode":"minify"}: code

```
`\n${a}\n\n${b}\n\n${c}\n\n${d};\n`;
```
