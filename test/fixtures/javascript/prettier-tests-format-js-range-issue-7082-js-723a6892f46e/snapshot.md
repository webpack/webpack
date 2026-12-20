## tokenizes: tokens

```
export[0,6] const[7,12] name[13,19] =[20,21] name[22,28] .[28,29] name[29,35] `[35,36] template[36,50] `[50,51] ;[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ExportNamedDeclaration[0,52]
    declaration: VariableDeclaration[7,52] kind="const"
      declarations: VariableDeclarator[13,51]
        id: Identifier[13,19] name="Button"
        init: TaggedTemplateExpression[22,51]
          tag: MemberExpression[22,35]
            object: Identifier[22,28] name="styled"
            property: Identifier[29,35] name="button"
          quasi: TemplateLiteral[35,51]
            quasis: TemplateElement[36,50] value={"raw":"\ncolor: blue;\n","cooked":"\ncolor: blue;\n"} tail
```

## prints {"mode":"beautify"}: code

```
export const Button = styled.button`
color: blue;
`;
```

## prints {"mode":"minify"}: code

```
export const Button=styled.button`
color: blue;
`;
```

## prints {"mode":"copy"}: code

```
export const Button = styled.button`
color: blue;
`;

```
