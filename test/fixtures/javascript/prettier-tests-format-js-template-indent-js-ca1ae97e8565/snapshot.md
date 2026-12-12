## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] )[13,14] =>[15,17] {[18,19] {[22,23] {[28,29] {[36,37] return[46,52] `[53,54] template[54,80] ${[80,82] name[82,85] ([85,86] {[86,87] name[90,94] :[94,95] name[96,100] ,[100,101] name[104,108] :[108,109] name[110,114] }[115,116] )[116,117] }[117,118] template[118,152] `[152,153] ;[153,154] }[161,162] }[167,168] }[171,172] }[173,174] ;[174,175] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body: VariableDeclaration[0,175] kind="const"
    declarations: VariableDeclarator[6,174]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,174]
        body: BlockStatement[18,174]
          body: BlockStatement[22,172]
            body: BlockStatement[28,168]
              body: BlockStatement[36,162]
                body: ReturnStatement[46,154]
                  argument: TemplateLiteral[53,153]
                    quasis[0]: TemplateElement[54,80] value={"raw":"\nline 1\nline 2\n...\nline n\n","cooked":"\nline 1\nline 2\n...\nline n\n"}
                    quasis[1]: TemplateElement[118,152] value={"raw":"\nline n + 1\nline n + 2\nline n + n\n","cooked":"\nline n + 1\nline n + 2\nline n + n\n"} tail
                    expressions: CallExpression[82,117]
                      callee: Identifier[82,85] name="foo"
                      arguments: ObjectExpression[86,116]
                        properties[0]: Property[90,100] kind="init"
                          key: Identifier[90,94] name="many"
                          value: Identifier[96,100] name="keys"
                        properties[1]: Property[104,114] kind="init"
                          key: Identifier[104,108] name="many"
                          value: Identifier[110,114] name="keys"
```

## prints {"mode":"beautify"}: code

```
const foo =
  () => {
    {
      {
        {
          return `\nline 1\nline 2\n...\nline n\n${foo(
            { many: keys, many: keys }
          )}\nline n + 1\nline n + 2\nline n + n\n`;
        }
      }
    }
  };
```

## prints {"mode":"minify"}: code

```
const foo=()=>{{{{return`\nline 1\nline 2\n...\nline n\n${foo({many:keys,many:keys})}\nline n + 1\nline n + 2\nline n + n\n`}}}};
```

## prints {"mode":"copy"}: code

```
const foo = () => {
  {
    {
      {
        return `
line 1
line 2
...
line n
${foo({
  many: keys,
  many: keys
})}
line n + 1
line n + 2
line n + n
`;
      }
    }
  }
};
```
