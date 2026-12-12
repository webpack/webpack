## tokenizes: tokens

```
export[0,6] const[7,12] name[13,18] =[19,20] name[21,27] .[27,28] name[28,31] `[31,32] template[32,80] ${[80,82] name[82,93] }[93,94] template[94,147] ${[147,149] name[149,158] }[158,159] template[159,165] ${[165,167] name[167,173] }[173,174] template[174,201] `[201,202] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body: ExportNamedDeclaration[0,202]
    declaration: VariableDeclaration[7,202] kind="const"
      declarations: VariableDeclarator[13,202]
        id: Identifier[13,18] name="Group"
        init: TaggedTemplateExpression[21,202]
          tag: MemberExpression[21,31]
            object: Identifier[21,27] name="styled"
            property: Identifier[28,31] name="div"
          quasi: TemplateLiteral[31,202]
            quasis[0]: TemplateElement[32,80] value={"raw":"\n  margin: 0;\n\n  .input {\n    margin: 0;\n  }\n\n  ","cooked":"\n  margin: 0;\n\n  .input {\n    margin: 0;\n  }\n\n  "}
            quasis[1]: TemplateElement[94,147] value={"raw":":not(:first-child) {\n    margin: 0;\n  }\n\n  & > :not(.","cooked":":not(:first-child) {\n    margin: 0;\n  }\n\n  & > :not(."}
            quasis[2]: TemplateElement[159,165] value={"raw":"):not(","cooked":"):not("}
            quasis[3]: TemplateElement[174,201] value={"raw":") {\n    display: flex;\n  }\n","cooked":") {\n    display: flex;\n  }\n"} tail
            expressions[0]: Identifier[82,93] name="StyledInput"
            expressions[1]: Identifier[149,158] name="inputWrap"
            expressions[2]: Identifier[167,173] name="Button"
```

## prints {"mode":"beautify"}: code

```
export const Group = styled.div`
  margin: 0;

  .input {
    margin: 0;
  }

  ${StyledInput}:not(:first-child) {
    margin: 0;
  }

  & > :not(.${inputWrap}):not(${Button}) {
    display: flex;
  }
`;
```

## prints {"mode":"minify"}: code

```
export const Group=styled.div`
  margin: 0;

  .input {
    margin: 0;
  }

  ${StyledInput}:not(:first-child) {
    margin: 0;
  }

  & > :not(.${inputWrap}):not(${Button}) {
    display: flex;
  }
`;
```

## prints {"mode":"copy"}: code

```
export const Group = styled.div`
  margin: 0;

  .input {
    margin: 0;
  }

  ${StyledInput}:not(:first-child) {
    margin: 0;
  }

  & > :not(.${inputWrap}):not(${Button}) {
    display: flex;
  }
`

```
