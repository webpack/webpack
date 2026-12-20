## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,20] .[20,21] name[21,24] `[24,25] template[25,58] ${[58,60] name[60,64] }[64,65] template[65,88] `[88,89] ;[89,90] const[92,97] name[98,104] =[105,106] name[107,113] .[113,114] name[114,117] `[117,118] template[118,140] ${[140,142] name[142,153] .[153,154] name[154,156] }[156,157] template[157,165] ${[165,167] name[167,171] }[171,172] template[172,213] ${[213,215] name[215,219] }[219,220] template[220,244] ${[244,246] name[246,265] }[265,266] template[266,337] ${[337,339] name[339,344] }[344,345] template[345,421] ${[421,423] name[423,427] }[427,428] template[428,453] ${[453,455] name[455,460] }[460,461] template[461,532] ${[532,534] name[534,553] }[553,554] template[554,630] `[630,631] ;[631,632] end=633
```

## parses: tree

```
Program[0,633] sourceType="module"
  body[0]: VariableDeclaration[0,90] kind="const"
    declarations: VariableDeclarator[6,89]
      id: Identifier[6,11] name="Steps"
      init: TaggedTemplateExpression[14,89]
        tag: MemberExpression[14,24]
          object: Identifier[14,20] name="styled"
          property: Identifier[21,24] name="div"
        quasi: TemplateLiteral[24,89]
          quasis[0]: TemplateElement[25,58] value={"raw":"\n  @media (min-width: 1px) {\n    ","cooked":"\n  @media (min-width: 1px) {\n    "}
          quasis[1]: TemplateElement[65,88] value={"raw":":nth-child(odd) {}\n  }\n","cooked":":nth-child(odd) {}\n  }\n"} tail
          expressions: Identifier[60,64] name="Step"
  body[1]: VariableDeclaration[92,632] kind="const"
    declarations: VariableDeclarator[98,631]
      id: Identifier[98,104] name="Steps2"
      init: TaggedTemplateExpression[107,631]
        tag: MemberExpression[107,117]
          object: Identifier[107,113] name="styled"
          property: Identifier[114,117] name="div"
        quasi: TemplateLiteral[117,631]
          quasis[0]: TemplateElement[118,140] value={"raw":"\n  @media (min-width: ","cooked":"\n  @media (min-width: "}
          quasis[1]: TemplateElement[157,165] value={"raw":") {\n    ","cooked":") {\n    "}
          quasis[2]: TemplateElement[172,213] value={"raw":" {\n      margin-bottom: 90px;\n    }\n\n    ","cooked":" {\n      margin-bottom: 90px;\n    }\n\n    "}
          quasis[3]: TemplateElement[220,244] value={"raw":":nth-child(odd) {\n      ","cooked":":nth-child(odd) {\n      "}
          quasis[4]: TemplateElement[266,337] value={"raw":" {\n        grid-row: 1;\n        grid-column: 3 / span 3;\n      }\n      ","cooked":" {\n        grid-row: 1;\n        grid-column: 3 / span 3;\n      }\n      "}
          quasis[5]: TemplateElement[345,421] value={"raw":" {\n        grid-row: 1;\n        grid-column: 7 / span 6;\n      }\n    }\n\n    ","cooked":" {\n        grid-row: 1;\n        grid-column: 7 / span 6;\n      }\n    }\n\n    "}
          quasis[6]: TemplateElement[428,453] value={"raw":":nth-child(even) {\n      ","cooked":":nth-child(even) {\n      "}
          quasis[7]: TemplateElement[461,532] value={"raw":" {\n        grid-row: 1;\n        grid-column: 3 / span 6;\n      }\n      ","cooked":" {\n        grid-row: 1;\n        grid-column: 3 / span 6;\n      }\n      "}
          quasis[8]: TemplateElement[554,630] value={"raw":" {\n        grid-row: 1;\n        grid-column: 10 / span 3;\n      }\n    }\n  }\n","cooked":" {\n        grid-row: 1;\n        grid-column: 10 / span 3;\n      }\n    }\n  }\n"} tail
          expressions[0]: MemberExpression[142,156]
            object: Identifier[142,153] name="breakpoints"
            property: Identifier[154,156] name="lg"
          expressions[1]: Identifier[167,171] name="Step"
          expressions[2]: Identifier[215,219] name="Step"
          expressions[3]: Identifier[246,265] name="StepItemDescription"
          expressions[4]: Identifier[339,344] name="Image"
          expressions[5]: Identifier[423,427] name="Step"
          expressions[6]: Identifier[455,460] name="Image"
          expressions[7]: Identifier[534,553] name="StepItemDescription"
```

## prints {"mode":"beautify"}: code

```
const Steps = styled.div`
  @media (min-width: 1px) {
    ${Step}:nth-child(odd) {}
  }
`;

const Steps2 = styled.div`
  @media (min-width: ${breakpoints.lg}) {
    ${Step} {
      margin-bottom: 90px;
    }

    ${Step}:nth-child(odd) {
      ${StepItemDescription} {
        grid-row: 1;
        grid-column: 3 / span 3;
      }
      ${Image} {
        grid-row: 1;
        grid-column: 7 / span 6;
      }
    }

    ${Step}:nth-child(even) {
      ${Image} {
        grid-row: 1;
        grid-column: 3 / span 6;
      }
      ${StepItemDescription} {
        grid-row: 1;
        grid-column: 10 / span 3;
      }
    }
  }
`;
```

## prints {"mode":"minify"}: code

```
const Steps=styled.div`
  @media (min-width: 1px) {
    ${Step}:nth-child(odd) {}
  }
`;const Steps2=styled.div`
  @media (min-width: ${breakpoints.lg}) {
    ${Step} {
      margin-bottom: 90px;
    }

    ${Step}:nth-child(odd) {
      ${StepItemDescription} {
        grid-row: 1;
        grid-column: 3 / span 3;
      }
      ${Image} {
        grid-row: 1;
        grid-column: 7 / span 6;
      }
    }

    ${Step}:nth-child(even) {
      ${Image} {
        grid-row: 1;
        grid-column: 3 / span 6;
      }
      ${StepItemDescription} {
        grid-row: 1;
        grid-column: 10 / span 3;
      }
    }
  }
`;
```

## prints {"mode":"copy"}: code

```
const Steps = styled.div`
  @media (min-width: 1px) {
    ${Step}:nth-child(odd) {}
  }
`;

const Steps2 = styled.div`
  @media (min-width: ${breakpoints.lg}) {
    ${Step} {
      margin-bottom: 90px;
    }

    ${Step}:nth-child(odd) {
      ${StepItemDescription} {
        grid-row: 1;
        grid-column: 3 / span 3;
      }
      ${Image} {
        grid-row: 1;
        grid-column: 7 / span 6;
      }
    }

    ${Step}:nth-child(even) {
      ${Image} {
        grid-row: 1;
        grid-column: 3 / span 6;
      }
      ${StepItemDescription} {
        grid-row: 1;
        grid-column: 10 / span 3;
      }
    }
  }
`;

```
